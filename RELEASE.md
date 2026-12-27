# v0.1.0 release notes

Adds a classic ESP32 logical GPIO explorer (not a physical board pinout), common 4/5-band resistor calculator, homepage and three Arduino-ESP32 sketches. Sensor Check and the MIT license are preserved.

## Validation

The release candidate at `818606d626e24ddf30ac82d60f7bb3f5f95748d8` passed [logic, Chromium and Arduino compilation CI](https://github.com/nileshgaikwad6801o-ship-it/EmbeddedDevKit/actions/runs/52111678523). Arduino compilation targets `esp32:esp32:esp32` with core 3.2.0. Physical hardware execution has not been tested; verify module pin availability, voltage limits and wiring before use. This is an educational toolkit, not a substitute for board documentation. ESP32-S2/S3/C3 and other variants are outside the explorer scope.

References: [GPIO guide](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/gpio.html), [module restrictions](https://documentation.espressif.com/projects/esp-faq/en/latest/software-framework/peripherals/gpio.html).
