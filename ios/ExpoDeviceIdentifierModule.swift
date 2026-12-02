import ExpoModulesCore

public final class ExpoDeviceIdentifierModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoDeviceIdentifier")

    AsyncFunction("getIdentifier") { () throws -> String in
      do {
        return try DeviceIdentifierProvider().getIdentifier()
      } catch is KeychainError {
        throw IdentifierStorageAccessException()
      }
    }
  }
}
