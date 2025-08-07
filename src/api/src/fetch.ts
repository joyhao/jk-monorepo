/*
 * @Descripttion:
 * @version: 1.0.0
 * @Author: joykit
 */

import type { AxiosInstance } from "axios";

export function fetch(http: AxiosInstance) {
  return {
    async get(url: string, params = {}) {
      try {
        const data = await http.get(url, { params });
        return data;
      } catch (err) {}
    },

    async export(url: string, params = {}) {
      try {
        const data = await http.post(url, params, {
          // @ts-ignore
          "jk-is-export": true,
          responseType: "blob",
        });
        return data;
      } catch (err) {}
    },
    async import(url: string, params = {}) {
      try {
        const data = await http.post(url, params, {});
        return data;
      } catch (err) {}
    },
    async delete(url: string, params = {}) {
      try {
        const data = await http.delete(url, { data: params });
        return data;
      } catch (err) {}
    },

    async post(url: string, params = {}) {
      try {
        const data = await http.post(url, params);
        return data;
      } catch (err) {}
    },
    async put(url: string, params = {}) {
      try {
        const data = await http.put(url, params);
        return data;
      } catch (err) {}
    },
    async login(url: string, params = {}) {
      try {
        const data = await http.post(url, params);
        return data;
      } catch (err) {}
    },
    async form(url: string, params = {}) {
      try {
        const data = await http.post(url, params, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        return data;
      } catch (err) {}
    },
  };
}
