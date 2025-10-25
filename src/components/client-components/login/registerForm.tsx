'use client'

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2Icon } from "lucide-react"
export default function RegisterForm() {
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
        <Dialog>

            <DialogTrigger>
                <span className="font-semibold hover:underline"> Đăng ký ngay</span>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]" forceMount>
                <DialogHeader>
                    <DialogTitle>Đăng ký</DialogTitle>
                    <DialogDescription>Đăng ký tài khoản mới.</DialogDescription>
                </DialogHeader>
                <div >
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleClick)} className="grid gap-4">

                            {/* {field email} */}
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="Eamil của bạn"
                                                {...field} />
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
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type={`${changeTypePass}`}
                                                placeholder="Nhập mật khẩu"
                                                {...field} />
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
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type={`${changeTypePass}`}
                                                placeholder="Nhập lại mật khẩu"
                                                {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>
                            </FormField>
                            <DialogFooter>
                                {/* <DialogClose>Đóng</DialogClose> */}
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <Loader2Icon className="animate-spin mr-2" />
                                            Đang đăng ký ...
                                        </>
                                    ) : (
                                        <>
                                            Đăng ký
                                        </>
                                    )}
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </div>
            </DialogContent>
        </Dialog >
    )
}