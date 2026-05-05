/* eslint-disable @typescript-eslint/no-empty-object-type */
import '@react-three/fiber';

declare module '@react-three/fiber' {
  interface ThreeElements {
    bufferAttribute: ThreeElements['bufferAttribute'] & {
      args?: unknown[];
    };
  }
}
