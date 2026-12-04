import React from "react";
import {cn} from "@/lib/utils";
interface SkillProgressProps{name:string;percentage?:number;gradient?:string;delay?:number;className?:string}
export default function SkillProgress({name,className}:SkillProgressProps){return <div className={cn("mb-5 border-b border-gray-300 dark:border-gray-700 pb-4",className)}><span className="text-lg font-medium text-gray-800 dark:text-gray-200">{name}</span></div>;}
