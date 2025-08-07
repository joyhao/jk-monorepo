import { removeToken } from "@jn/utils/token";

export interface Error {
  status: number;
  data: { message: string };
  statusText: string;
  message: string;
}

export function errorStatus(error: Error) {
  switch (error.status) {
    case 401:
      removeToken();
      window.location.href = "/login";
      return "未授权,请重新登录";
    case 404:
      return "接口未找到";
    case 400:
      return error.data.message;
    case 405:
      return "请检查post或者get";
    case 500:
      return "服务器内部错误:" + error.statusText;
    default:
      return error.message;
  }
}
