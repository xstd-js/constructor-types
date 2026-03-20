export type AbstractConstructor<GArguments extends readonly any[], GInstance> = abstract new (
  ...args: GArguments
) => GInstance;

export type GenericAbstractConstructor = AbstractConstructor<any, any>;
