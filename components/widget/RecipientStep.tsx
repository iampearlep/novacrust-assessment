"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { CurrencySelector, CurrencyOption } from "./CurrencySelector";
import { useState } from "react";

const BANK_OPTIONS: CurrencyOption[] = [
    { value: "access", label: "Access Bank", icon: "/assets/Wallet.svg" },
    { value: "gtb", label: "Guaranty Trust Bank", icon: "/assets/Wallet.svg" },
    { value: "uba", label: "United Bank for Africa", icon: "/assets/Wallet.svg" },
    { value: "zenith", label: "Zenith Bank", icon: "/assets/Wallet.svg" },
];

interface RecipientStepProps {
    onBack: () => void;
    onNext: () => void;
}

export default function RecipientStep({ onBack, onNext }: RecipientStepProps) {
    const [selectedBank, setSelectedBank] = useState("");

    return (
        <Card className="border-none shadow-2xl rounded-[32px] overflow-hidden bg-white p-2">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4 sm:pb-6 px-4 sm:px-6 pt-4 sm:pt-6">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onBack}
                    className="h-8 w-8 -ml-2 hover:bg-[#F2F2F2] rounded-full"
                >
                    <ArrowLeft className="h-4 w-4 text-[#000E10]" />
                </Button>
                <CardTitle className="text-xl font-bold text-center flex-1 pr-6 text-[#013941]">
                    Recipient details
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6 px-4 sm:px-6">

                <div className="space-y-2">
                    <Label htmlFor="bank" className="text-[13px] font-bold text-[#013941] pl-1">Bank</Label>
                    <CurrencySelector
                        value={selectedBank}
                        onChange={setSelectedBank}
                        options={BANK_OPTIONS}
                        placeholder="Select an option"
                        type="full"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="account" className="text-[13px] font-bold text-[#013941] pl-1">Account number</Label>
                    <Input
                        id="account"
                        placeholder="Enter your account number"
                        className="h-[56px] rounded-[20px] bg-[#FFFFFF] border-[#E0E0E0] text-base px-5 hover:bg-[#F5F5F5] transition-colors shadow-sm placeholder:text-[#828282] focus-visible:ring-0 focus:border-[#013941]/50 focus:shadow-[0_0_0_1px_rgba(1,57,65,0.1)] text-[#000E10]"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name" className="text-[13px] font-bold text-[#013941] pl-1">Account name</Label>
                    <div className="flex h-[56px] w-full items-center rounded-[20px] border-none bg-[#F2F2F2] px-5 text-base text-[#828282] font-medium">
                        ODUTUGA GBEKE
                    </div>
                </div>

            </CardContent>

            <CardFooter className="pt-4 pb-4 sm:pb-6 px-4 sm:px-6">
                <Button
                    className="w-full h-14 text-[16px] font-semibold rounded-[20px] bg-[#013941] hover:bg-[#002d27] shadow-lg shadow-[#013941]/10 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    onClick={onNext}
                >
                    Next
                </Button>
            </CardFooter>
        </Card>
    );
}
