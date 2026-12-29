import { Icon, type IconProps } from "./Icon";
export function Snowflake(p: IconProps) {
  return (
    <Icon {...p}>
      <path pathLength={1} d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" />
      <path pathLength={1} d="M9.6 4l2.4 2.2L14.4 4M9.6 20l2.4-2.2 2.4 2.2M4.6 10.3l3.2.7-1 3.1M19.4 13.7l-3.2-.7 1-3.1M4.6 13.7l3.2-.7-1-3.1M19.4 10.3l-3.2.7 1 3.1" />
    </Icon>
  );
}
