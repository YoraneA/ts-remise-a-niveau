export const REQUIRE_FLAG_KEY = "requireFlag";

// TODO : décorateur basé sur SetMetadata(REQUIRE_FLAG_KEY, name)
export const RequireFlag = (name: string): MethodDecorator & ClassDecorator => {
  void name;
  return () => undefined;
};
