"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { BasicFormData, basicFormSchema } from "@/lib/schemas/basicFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";

export default function FormPage() {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<BasicFormData>({ resolver: zodResolver(basicFormSchema) });

    const onSubmit = (data: BasicFormData) => {
        console.log("Form Data:", data);
    };

    return (
        <main className="min-h-screen flex items-center justify-center">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-6 p-6 border rounded-lg">
                <h1 className="text-xl font-semibold">Basic Registration Form</h1>

                {/* Name */}
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input {...register("name")} placeholder="Your name" />
                    {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <Label>Email</Label>
                    <Input {...register("email")} placeholder="you@example.com" />
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>

                {/* Gender */}
                <div className="space-y-2">
                    <Label>Gender</Label>
                    <RadioGroup>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="male" {...register("gender")} />
                            <Label>Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="female" {...register("gender")} />
                            <Label>Female</Label>
                        </div>
                    </RadioGroup>
                    {errors.gender && <p className="text-sm text-red-500">{errors.gender.message}</p>}
                </div>

                {/* Agree */}
                <div className="flex items-center space-x-2">
                    <Controller
                        name="agree"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </div>
                        )}
                    />

                    <Checkbox {...register("agree")} />
                    <Label>I agree to the terms</Label>
                </div>
                {errors.agree && <p className="text-sm text-red-500">{errors.agree.message}</p>}

                <Button type="submit" className="w-full">
                    Submit
                </Button>
            </form>
        </main>
    );
}
