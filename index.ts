import "fast-text-encoding";
import "react-native-get-random-values";
import { Buffer } from "buffer";

import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";

configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

global.Buffer = Buffer;

Buffer.prototype.subarray = function subarray(
  begin: number | undefined,
  end: number | undefined,
) {
  const result = Uint8Array.prototype.subarray.apply(this, [begin, end]);
  Object.setPrototypeOf(result, Buffer.prototype); // for `Buffer` prototype (adds `readUIntLE`!)
  return result;
};
global.TextEncoder = require("text-encoding").TextEncoder;

import "expo-router/entry";
