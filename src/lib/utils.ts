import clsx, {ClassValue} from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inpits: ClassValue[]){
  return twMerge(clsx(inpits));
}