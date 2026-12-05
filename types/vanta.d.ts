declare module "vanta/dist/vanta.clouds.min" {
  const CLOUDS: (options: Record<string, unknown>) => {
    destroy: () => void;
  };

  export default CLOUDS;
}

declare module "vanta/dist/vanta.fog.min" {
  const FOG: (options: Record<string, unknown>) => {
    destroy: () => void;
  };

  export default FOG;
}