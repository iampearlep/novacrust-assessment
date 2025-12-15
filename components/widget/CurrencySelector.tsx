"use client";
import Image from "next/image";
import { Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface CurrencyOption {
    value: string;
    label: string;
    icon: string;
    subLabel?: string;
}

interface CurrencySelectorProps {
    value: string;
    onChange: (val: string) => void;
    options: CurrencyOption[];
    placeholder?: string;
    type?: "pill" | "full";
    showSearch?: boolean;
}

export function CurrencySelector({ value, onChange, options, placeholder, type = "full", showSearch = true }: CurrencySelectorProps) {
    const selectedOption = options.find((o) => o.value === value);

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger
                className={type === "pill"
                    ? "w-fit gap-5 bg-[#F2F2F2] hover:bg-[#E0E0E0] border-transparent h-9 rounded-full px-3 text-[#000E10] font-semibold focus:ring-0 shadow-none data-[state=open]:bg-[#E0E0E0]"
                    : "h-[56px] rounded-[20px] bg-[#FFFFFF] border-[#E0E0E0] text-base px-5 hover:bg-[#F5F5F5] transition-colors shadow-sm [&>span]:text-[#828282] data-[state=open]:border-[#013941]/50"
                }
            >
                {type === "pill" ? (
                    <>
                        {selectedOption ? (
                            <div className="flex items-center gap-2">
                                <Image src={selectedOption.icon} alt={selectedOption.label} width={20} height={20} className="rounded-full" />
                                <span>{selectedOption.label.split("-")[0].trim()}</span>
                            </div>
                        ) : <SelectValue placeholder={placeholder} />}
                    </>
                ) : (
                    <SelectValue placeholder={placeholder} />
                )}
            </SelectTrigger>

            <SelectContent className="bg-white border-[#E0E0E0] p-0 min-w-[240px] rounded-xl shadow-lg">
                {showSearch && (
                    <div className="p-3 pb-2 bg-white sticky top-0 z-10">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#828282]" />
                            <input
                                className="w-full rounded-lg border border-[#E0E0E0] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#013941]/50 text-[#000E10] placeholder:text-[#828282]"
                                placeholder="Search"
                                onClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => e.stopPropagation()}
                            />
                        </div>
                    </div>
                )}

                <div className="px-1 pb-1 max-h-[220px] overflow-y-auto">
                    {options.map((option) => (
                        <SelectItem
                            key={option.value}
                            value={option.value}
                            className="rounded-lg py-3 cursor-pointer hover:bg-[#F5F5F5] focus:bg-[#F5F5F5] data-[state=checked]:bg-[#F2F2F2]"
                        >
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 relative flex items-center justify-center shrink-0">
                                    <Image
                                        src={option.icon}
                                        alt={option.label}
                                        width={32}
                                        height={32}
                                        className="rounded-full object-contain"
                                    />
                                </div>
                                <span className="font-semibold text-[#000E10]">{option.label}</span>
                            </div>
                        </SelectItem>
                    ))}
                </div>
            </SelectContent>
        </Select>
    );
}
