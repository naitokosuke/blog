{ pkgs, lib, config, inputs, ... }:

{
  # Node.js and pnpm are managed by Vite+ (package.json#devEngines)
  packages = [ pkgs.git ];
}
