import { Icon, type IconProps } from "./Icon";
export function Sun(p: IconProps) {
  return (
    <Icon {...p}>
      <circle pathLength={1} cx="12" cy="12" r="4.2" />
      <path pathLength={1} d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </Icon>
  );
}
