/*
 * @Descripttion:
 * @version: 1.0.0
 * @Author: joykit
 * @Date: 2020-07-06 15:22:47
 * @LastEditors: joykit
 */

import axios, { type AxiosResponse } from "axios";

import { getToken } from "@jn/utils/token";

import { fetch } from "./fetch.ts";

import { errorStatus } from "./errorStatus.ts";

// axios 配置

//文件名处理
function getFile(response: BlobPart, headers: { [x: string]: any }) {
  const blob = new Blob([response], {
    type: headers["content-type"],
  });
  const sp = "attachment;filename*=UTF-8''";
  const sp1 = "attachment;filename=";
  const disposition = headers["content-disposition"]; //获取文件名

  if (disposition) {
    const fileName = decodeURI(disposition.replace(sp, "").replace(sp1, ""));
    return {
      blob,
      fileName,
    };
  } else {
    return {
      blob,
      fileName: "",
    };
  }
}

// @ts-ignore
function formatResult(response, config, headers) {
  // 文件导出
  if (config["jk-is-export"]) {
    const { blob, fileName } = getFile(response, headers);
    if (fileName) {
      return {
        message: "导出成功",
        result: {
          blob,
          fileName,
        },
        isSuccess: true,
        status: 200,
      };
    } else {
      return {
        message: "导出失败",
        result: null,
        isSuccess: false,
        status: 500,
      };
    }
  }

  if (response.code === 200) {
    return {
      message: response.msg,
      result: response.res,
      isSuccess: true,
      status: 200,
    };
  }

  return {
    message: response.msg,
    result: null,
    isSuccess: false,
    status: response.code,
  };
}

export function Http(baseURL: string) {
  const http = axios.create({
    timeout: 1000 * 60,
    baseURL: baseURL,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Bearer " + getToken(),
    },
  });

  http.interceptors.response.use(
    // @ts-ignore
    (response: AxiosResponse) => {
      return formatResult(response.data, response.config, response.headers);
    },
    (error) => {
      let msg = "";
      if (!error.response) {
        msg = "网络错误";
      } else {
        msg = errorStatus(error.response);
      }

      return {
        message: msg,
        result: null,
        isSuccess: false,
      };
    }
  );

  return {
    ...fetch(http),
  };
}
