'use client'
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form"
import z from "zod";

import { Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
export default function RegisterSheet() {
    // quan ly trang thai type pass
    const [changeTypePass, setChangeTypePass] = useState("password")
    const [isLoading, setIsLoading] = useState(false);
    //nếu người dùng bỏ trống
    const FormSchema = z.object({
        email: z.string().nonempty("Vui lòng nhập email"),
        password: z.string().nonempty("Vui lòng nhập mật khẩu"),
        confirmPassword: z.string().nonempty("Vui lòng nhập lại mật khẩu"),
    })

    // su kien goi AIP dang ky
    const handleClick = async (dataForm: z.infer<typeof FormSchema>) => {
        setIsLoading(true);
        try {
            // goi API
            const res = await fetch(`https://68a970f4b115e67576eb26dc.mockapi.io/api/login/user?email=${dataForm.email}&password=${dataForm.password}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });
            console.log(dataForm.email);
            console.log(dataForm.password);
            if (res.ok) {
                console.log("Đăng ký thành công");
            }
            else {
                console.log("Thất bại")
            }
        } catch (error) {
            console.log("Mất kết nối")
        }
        finally {
            setIsLoading(false);
        }
    }

    // Quan ly trang thai form
    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
        mode: "onSubmit",
        reValidateMode: "onChange", // khi gõ lại sẽ validate tiếp
    })
    return (

        <Sheet>
            <SheetTrigger asChild>
                <p>Bạn chưa có tài khoản? <span className="font-semibold text-[#FF6900]"> Đăng ký ngay</span></p>
            </SheetTrigger>
            <SheetContent side="bottom" className="flex-col items-center space-y-7 h-full px-3">
                <SheetHeader>
                    <SheetTitle className="text-center text-3xl font-semibold text-[#FF6900]">Đăng ký</SheetTitle>
                    <SheetDescription></SheetDescription>
                </SheetHeader >
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleClick)} className="grid w-full max-w-sm items-center gap-3 space-y-7">

                        {/* {field email} */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#FF6900]">Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="Eamil của bạn"
                                            {...field}
                                            className="border-[#FF6900]" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}>
                        </FormField>

                        {/* {field password} */}
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#FF6900]">Password</FormLabel>
                                    <FormControl>
                                        <Input
                                            type={`${changeTypePass}`}
                                            placeholder="Nhập mật khẩu"
                                            {...field}
                                            className="border-[#FF6900]" />
                                    </FormControl>
                                    <FormMessage />
                                    <div className="flex items-center gap-3">
                                        <Checkbox
                                            id="terms"
                                            className="border-[#FF6900]"
                                            onCheckedChange={(e) => {
                                                changeTypePass == "text" ? setChangeTypePass("password") : setChangeTypePass("text")
                                            }}>
                                        </Checkbox>
                                        <Label htmlFor="terms">Hiện mật khẩu</Label>
                                    </div>
                                </FormItem>
                            )}>
                        </FormField>

                        {/* {field password} */}
                        <FormField
                            control={form.control}
                            name="confirmPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#FF6900]">Confirm Password</FormLabel>
                                    <FormControl>
                                        <Input
                                            type={`${changeTypePass}`}
                                            placeholder="Nhập lại mật khẩu"
                                            {...field}
                                            className="border-[#FF6900]" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}>
                        </FormField>
                        <Button type="submit" className="bg-[#FF6900] max-w-sm w-full " disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2Icon className="animate-spin mr-2" />
                                    Đang đăng ký...
                                </>
                            ) : (
                                <>
                                    Đăng ký ngay
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </SheetContent >
        </Sheet >
    )
}