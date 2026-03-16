import { greet } from "tnpm-test-fixture";
export function greetLoud(name: string): string {
  return greet(name).toUpperCase();
}
