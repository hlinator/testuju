import type { ComponentType } from "react";
import { Icon, type IconProps } from "./Icon";
import { Snowflake } from "./Snowflake";
import { Sun } from "./Sun";

export { Icon, Snowflake, Sun };
export type { IconProps };

const P = (d: string) => <path pathLength={1} d={d} />;

export const Boot = (p: IconProps) => (
  <Icon {...p}>
    {P("M7 3.5h5.5l.6 7.2 5.6 2.4c1.5.6 2.3 1.8 2.3 3.3v1.1H4.5L5.6 9 7 3.5z")}
    {P("M4.5 17.5v2.2h16.5v-2.2M9.4 6.5h3.3M9.2 9h3.6M13.4 12.2l-1.4 2M16 13.4l-1.3 2")}
  </Icon>
);
export const Snowshoe = (p: IconProps) => (
  <Icon {...p}>
    <ellipse pathLength={1} cx="12" cy="12" rx="5.2" ry="9.3" />
    {P("M8 7.5h8M7.2 11h9.6M7.4 14.5h9.2M8.6 18h6.8M12 2.7v18.6")}
  </Icon>
);
export const Pine = (p: IconProps) => (
  <Icon {...p}>
    {P("M9 21.5v-3M9 2.5l-3.8 6h2.3L4.6 13h2.6L4 18.5h10l-3.2-5.5h2.6l-2.9-4.5h2.3L9 2.5z")}
    {P("M17 21.5v-2.4M17 8.5l-2.4 4h1.5l-2 3.4h1.8l-1.9 3.2h6l-1.9-3.2h1.8l-2-3.4h1.5L17 8.5z")}
  </Icon>
);
export const Binoculars = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="6.7" cy="15.6" r="3.9" />
    <circle pathLength={1} cx="17.3" cy="15.6" r="3.9" />
    {P("M3.2 13.8 5.4 5.6a2 2 0 0 1 3.9.5v4.6M20.8 13.8l-2.2-8.2a2 2 0 0 0-3.9.5v4.6M9.3 11.2h5.4M10.6 15.2h2.8")}
  </Icon>
);
export const Aurora = (p: IconProps) => (
  <Icon {...p}>
    {P("M2.5 16.5c3-6 6.5-9.5 10-9.5s5.6 2 9 .5M2.5 19.5c3.5-4.4 7-6.7 10.4-6.7 3.4 0 5.3 1.4 8.6.3")}
    {P("M6 12.4v-2.6M9 9.8V6.4M12.4 7.6V4M15.6 8V5M18.8 8.2V6.2")}
    {P("M18.6 2.4v2.4M17.4 3.6h2.4")}
  </Icon>
);
export const Campfire = (p: IconProps) => (
  <Icon {...p}>
    {P("M12 3c.8 2.7 3.8 4.4 3.8 8a3.8 3.8 0 0 1-7.6 0c0-1.8.9-3 1.9-4 .1 1.2.7 2 1.4 2.4C11.8 7.6 11.3 5.3 12 3z")}
    {P("M3.5 20.5 20.5 16M3.5 16l17 4.5")}
  </Icon>
);
export const Hook = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="13" cy="3.6" r="1.2" />
    {P("M13 4.8v11.4a3.6 3.6 0 0 1-7.2 0v-2.4l-1.6 1.6M13 9.5c2.2.3 4 1.5 5.1 3.4")}
  </Icon>
);
export const Canoe = (p: IconProps) => (
  <Icon {...p}>
    {P("M2 14.5c3 2.4 6.4 3.6 10 3.6s7-1.2 10-3.6c-3.4.8-6.7 1.2-10 1.2s-6.6-.4-10-1.2z")}
    {P("M15 4.5 9.5 15.8M8.7 17.5l-1 2.2M3 21c2 0 2-.9 4-.9s2 .9 4 .9 2-.9 4-.9 2 .9 4 .9")}
  </Icon>
);
export const Paw = (p: IconProps) => (
  <Icon {...p}>
    {P("M12 12.4c-2.8 0-5.2 3.6-5.2 5.6 0 1.6 1.3 2.2 2.6 2.2 1.2 0 1.6-.6 2.6-.6s1.4.6 2.6.6c1.3 0 2.6-.6 2.6-2.2 0-2-2.4-5.6-5.2-5.6z")}
    <ellipse pathLength={1} cx="8.2" cy="7" rx="1.6" ry="2.3" />
    <ellipse pathLength={1} cx="15.8" cy="7" rx="1.6" ry="2.3" />
    <ellipse pathLength={1} cx="4.6" cy="11.4" rx="1.5" ry="2" />
    <ellipse pathLength={1} cx="19.4" cy="11.4" rx="1.5" ry="2" />
  </Icon>
);
export const Sauna = (p: IconProps) => (
  <Icon {...p}>
    {P("M7.5 3.5c-1.4 1.4 1.4 2.8 0 4.2s1.4 2.8 0 4.2M12 3.5c-1.4 1.4 1.4 2.8 0 4.2s1.4 2.8 0 4.2M16.5 3.5c-1.4 1.4 1.4 2.8 0 4.2s1.4 2.8 0 4.2")}
    {P("M3 15h18M4.5 15v5.5M19.5 15v5.5M3 20.5h18")}
  </Icon>
);
export const Reindeer = (p: IconProps) => (
  <Icon {...p}>
    {P("M9 9.5c-1.2-1.6-1.2-3.6 0-5.5M9 6.2 6.6 4.8M9 8.2 6 7.8M15 9.5c1.2-1.6 1.2-3.6 0-5.5M15 6.2l2.4-1.4M15 8.2l3-.4")}
    {P("M9.2 10.5c.8-.7 1.8-1 2.8-1s2 .3 2.8 1l.8 4.2c.2 1.2-.4 2.4-1.5 2.9L12 18.8l-2.1-1.2c-1.1-.5-1.7-1.7-1.5-2.9l.8-4.2z")}
    {P("M11.2 16.5h1.6M10.4 13.2h.01M13.6 13.2h.01")}
  </Icon>
);
export const Berry = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="8" cy="15.5" r="3.4" />
    <circle pathLength={1} cx="15.6" cy="16.4" r="3" />
    <circle pathLength={1} cx="12.6" cy="10.8" r="2.6" />
    {P("M12.6 8.2c0-2 1-3.8 3-4.8M15.6 3.4c1.6 0 3 .9 3.5 2.4-1.7.4-3.2-.2-3.5-2.4z")}
  </Icon>
);
export const Compass = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="12" cy="12" r="9.2" />
    {P("m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2zM12 2.8v1.6M12 19.6v1.6M2.8 12h1.6M19.6 12h1.6")}
  </Icon>
);
export const Group = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="9" cy="8" r="3.2" />
    {P("M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.6 5.2a3 3 0 0 1 0 5.6M17.8 14.6c1.9.9 3.2 2.9 3.2 5.2")}
  </Icon>
);
export const Pin = (p: IconProps) => (
  <Icon {...p}>
    {P("M12 21.5s-6.8-6.4-6.8-11.4a6.8 6.8 0 0 1 13.6 0c0 5-6.8 11.4-6.8 11.4z")}
    <circle pathLength={1} cx="12" cy="10" r="2.4" />
  </Icon>
);
export const Star = (p: IconProps) => (
  <Icon {...p}>{P("M12 2.5c.5 5.2 2.3 7 9.5 9.5-7.2 2.5-9 4.3-9.5 9.5-.5-5.2-2.3-7-9.5-9.5 7.2-2.5 9-4.3 9.5-9.5z")}</Icon>
);
export const Mountain = (p: IconProps) => (
  <Icon {...p}>
    {P("M2 19.5 9 8l3 4.6 2.2-3.2 7.8 10.1H2z")}
    {P("m7.2 11 1.8 1.2 1.6-1M12 12.6l2.2-3.2")}
  </Icon>
);
export const Arrow = (p: IconProps) => <Icon {...p}>{P("M4 12h15.5M14 6.5l5.5 5.5-5.5 5.5")}</Icon>;
export const Globe = (p: IconProps) => (
  <Icon {...p}>
    <circle pathLength={1} cx="12" cy="12" r="9" />
    {P("M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21M12 3C9.5 5.6 8.3 8.6 8.3 12s1.2 6.4 3.7 9")}
  </Icon>
);
export const Chat = (p: IconProps) => (
  <Icon {...p}>{P("M4.5 19.5 5.6 16A8.2 8.2 0 1 1 8.4 18.6l-3.9.9zM9 10.5h6M9 13.5h4")}</Icon>
);

export const iconMap = {
  snowflake: Snowflake,
  sun: Sun,
  boot: Boot,
  snowshoe: Snowshoe,
  pine: Pine,
  binoculars: Binoculars,
  aurora: Aurora,
  campfire: Campfire,
  hook: Hook,
  canoe: Canoe,
  paw: Paw,
  sauna: Sauna,
  reindeer: Reindeer,
  berry: Berry,
  compass: Compass,
  group: Group,
  pin: Pin,
  star: Star,
  mountain: Mountain,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconName = keyof typeof iconMap;
