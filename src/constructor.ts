export type Constructor<GArguments extends readonly any[], GInstance> = new (
  ...args: GArguments
) => GInstance;

export type GenericConstructor = Constructor<any, any>;
