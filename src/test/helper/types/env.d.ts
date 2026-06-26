export { };
declare global {
namespace NodeJS {
interface ProcessEnv {
BROWSER: "chrome" | "firefox" ,
ENV: "staging" | "prod" | "qa",
BASEURL: string,
HEAD: "true" | "false"

}
}
}