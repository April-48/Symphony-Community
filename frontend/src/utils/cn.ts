import clsx, { ClassValue } from 'clsx';

/** 简单的 className 拼接。需要更强能力时可换成 tailwind-merge。 */
export const cn = (...inputs: ClassValue[]) => clsx(inputs);
