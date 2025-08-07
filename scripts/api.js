import { get } from 'http';
import { mkdir, access, constants, writeFile, appendFile } from 'fs/promises';
import { create } from 'domain';
const prefix = 'http://192.168.110.217:18329';
const url = `${prefix}/v3/api-docs`;
const doc = await swagger();
const dir = 'src/interface';

const types = {
  integer: 0,
  number: 0,
  string: '',
  array: [],
  boolean: false
};

const iTypes = {
  integer: 'number',
  number: 'number',
  string: 'string',
  array: 'array',
  boolean: 'boolean'
};

await createDir();
const files = await createFile();
createContent();

/**
 * 创建文件夹
 */
async function createDir() {
  const exist = await checkDirExists(dir);
  if (!exist) {
    await mkdir(dir);
  }

  return true;
}

/**
 * 判断文件夹是否存在
 * @param {*} dir
 * @returns
 */
async function checkDirExists(dir) {
  try {
    await access(dir, constants.F_OK);
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * 创建文件
 */
function createFile() {
  const files = {};
  const { paths } = doc;
  const keys = Object.keys(paths);

  return new Promise(async (resolve, reject) => {
    for (const k in keys) {
      const path = keys[k];
      const body = paths[path];

      const url = path.slice(1);
      const newUrl = url.split('/');
      const name = newUrl.pop();
      const fileName = newUrl.join('.');

      if (!files[fileName]) {
        files[fileName] = [];
      }
      const item = {
        name: name,
        body: body,
        path: path
      };
      files[fileName].push(item);
      const filePath = dir + '/' + newUrl.join('.') + '.ts';
      // 可以做到清理之前文件的内容
      // 整个文件的开头
      const str = createHeand();
      await writeFile(filePath, str);
    }

    resolve(files);
  });
}

/**
 * 创建文件头部
 */
function createHeand() {
  const str = `import { getHttp } from '@apiHy/config.js';
  \n const prefix = '${prefix}';
  \n const http = getHttp(prefix);
  \n`;
  return str;
}

/**
 * 创建文件内容
 */
function createContent() {
  for (const path in files) {
    const file = files[path];
    const filePath = dir + '/' + path + '.ts';
    for (let i = 0; i < file.length; i++) {
      const fun = file[i];
      const str = createFunction(fun);

      appendFile(filePath, str);
    }
  }
}

function createRef(params) {
  const requestBodySchemas = doc.components.schemas;
  const ref = params?.split('/');

  if (ref) {
    const lastRef = ref[ref.length - 1];
    const properties = requestBodySchemas[lastRef].properties;
    return properties;
  }
}

/**
 * 创建方法参数
 * @param {*} properties
 */
function createParams(dpName, properties) {
  // 'multipart/form-data'
  // 'application/json'
  const param = {};
  let summary = '\n/*';

  for (const p in properties) {
    const item = properties[p];
    // 一次外链
    if (item.type) {
      summary += `\n  ${p}:${item.description}`;
      // 数组类型
      if (item.items) {
        // 二维数组
        if (item.items.items) {
          param[p] = [[types[item.items.items.type]]];
        } else {
          // 一维数组
          param[p] = [types[item.items.type]];
        }
      }
      // 基本类型
      else {
        param[p] = types[item.type];
      }
    }
    // 二次外链
    else {
      summary += `\n  ${p}:{`;
      param[p] = {};
      const properties2 = createRef(item.$ref);
      for (const p2 in properties2) {
        const item2 = properties2[p2];
        summary += `\n    ${p2}:${item2.description}`;
        param[p][p2] = types[item2.type];
      }
      summary += `\n  }`;
    }
  }
  summary += `\n*/`;

  return {
    param,
    summary
  };
}

/**
 *
 * @param {*} query
 * @returns
 */
function createQuery(dpName, query) {
  const param = {};
  let summary = '\n\t/*';
  let interfaceStr = '\n export interface ' + dpName + '{';

  for (let i = 0; i < query.length; i++) {
    const item = query[i];

    summary += `\n    ${item.name}:${item?.description ?? ''}`;
    param[item.name] = types[item.schema.type];
    interfaceStr += `\n\t ${[item.name]}: ${iTypes[item.schema.type]}`;
    summary += `\n`;
  }

  interfaceStr += `\n\t}`;
  summary += `\n\t*/`;
  return {
    param,
    interfaceStr,
    summary
  };
}

function createFunction({ name, body, path }) {
  const dpName = `${name}Param `;
  let str = '';
  // 循环一次，多次循环会导致方法名重复，暂时不考虑
  for (const k in body) {
    const value = body[k];
    let paramSummary = null;

    const formData = value.requestBody?.content['multipart/form-data']?.schema;
    const parameters = value.parameters;
    if (parameters) {
      paramSummary = createQuery(dpName, value.parameters);
    } else if (formData) {
      paramSummary = createParams(dpName, formData.properties);
    } else {
      const ref = value.requestBody?.content['application/json']?.schema.$ref;
      const properties = createRef(ref);
      paramSummary = createParams(dpName, properties);
    }

    const { param, interfaceStr } = paramSummary;

    str += createSummary(value, paramSummary);
    str += interfaceStr;

    const defaultParam = `${JSON.stringify(param)}`;

    const params = `params:any=${dpName}`;
    str += `
      \n export const ${dpName} = ${defaultParam}
      \n export function ${name} (${params}) {
          \n return http.${k}('${prefix}${path}',params)
      \n}\n\n`;
    break;
  }

  return str;
}

/**
 * 注释部分
 * @param {*} value
 * @param {*} paramSummary
 * @returns
 */
function createSummary(value, paramSummary) {
  const description = `//${value.description ?? value.summary}`;

  const str = `
    \n ${description}
    \n ${paramSummary.summary}
  `;
  return str;
}

function swagger() {
  return new Promise((resolve, reject) => {
    get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve(JSON.parse(data));
      });
    });
  });
}
