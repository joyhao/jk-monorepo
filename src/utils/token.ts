const toKenKey = "token";

// 储存token
export function setToken(token: string) {
  let userId = sessionStorage.getItem("user_Id");
  return sessionStorage.setItem(toKenKey + "_" + userId, token);
}
// 获取token
export function getToken() {
  let userId = sessionStorage.getItem("user_Id");
  return sessionStorage.getItem(toKenKey + "_" + userId);
}
// 删除token
export function removeToken() {
  let userId = sessionStorage.getItem("user_Id");
  return sessionStorage.removeItem(toKenKey + "_" + userId);
}
