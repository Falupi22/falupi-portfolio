/** YAML files are turned into plain objects at build time by @rollup/plugin-yaml. */
declare module '*.yml' {
  const data: unknown;
  export default data;
}
