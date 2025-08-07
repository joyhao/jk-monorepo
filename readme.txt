微前端测试


### axios 封装
src/api  
### 公共资源(css\img等)
src/assets
### 公共组件
src/components  
    jn-main 全局页面入口组件(非页面)
###  所有项目
src/project
### 公共函数
src/utils




###### 注： project 安装components  使用 ###  pnpm i @jn/main --workspace ###  (组件名称，在每个组件的package.json中) 
###### 注： components里面组件 最好执行npm run build 在给其他项目使用  ， package.json 配置请参考components/jk-main/package.json
###### 注： 运行项目，只需运行project下面的的任意项目(npm run dev / npm start)，执行pnpm i 其他组件就可以自行安装 , 打包请执行npm run build
###### 注:  components下组件项目也可以单独运行
###### 注:  安装全局插件请退回根项目(front-app-monorepo), 再执行 pnpm i xxx -w