package expo.modules.deviceidentifier

import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoDeviceIdentifierModule : Module() {

  private val context
    get() = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("ExpoDeviceIdentifier")

    AsyncFunction("getIdentifier") {
      DeviceIdentifierProvider(context).getIdentifier()
    }
  }
}
