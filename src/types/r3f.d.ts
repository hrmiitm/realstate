import '@react-three/fiber';

declare module '@react-three/fiber' {
  interface ThreeElements {
    bufferAttribute: ThreeElements['bufferAttribute'] & {
      args?: unknown[];
    };
  }
}
