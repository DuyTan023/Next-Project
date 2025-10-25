'use client'
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { MapPin, Mail, Truck, Facebook, Instagram, Twitter, Search, User, Heart, ShoppingCart } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"
import { useRouter } from "next/navigation"
export default function HeaderDesktop() {

    //quản lý trạng thái của search
    const [search, setSearch] = useState("");
    const router = useRouter();

    //hàm chuyển dữ lieeuwj tìm kiếm sàn trang tìm kiếm
    const handelSearch = () => {
        if (search.trim() !== "") {
            router.push(`/search?key=${encodeURIComponent(search)}`)
        }
    }

    return (
        < div className="space-y-3 hidden md:flex flex-col" >
            {/* {Phần thanh tiêu đền trên cùng} */}
            < div className=" flex justify-between text-gray-600 pt-2 text-[clamp(0.65rem,1vw,1.5rem)]" >

                <div className="flex space-x-2">
                    <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <p>260 Kv.Thoi Binh, P.Phuoc Thoi, TP CT</p>
                    </div>
                    <Separator orientation="vertical" className="bg-gray-500" />
                    <div className="flex items-center space-x-1">
                        <Mail className="w-4 h-4" />
                        <p>phanduytan314@gmail.com</p>
                    </div>
                </div>

                <div className="flex space-x-2">
                    <div className="flex items-center space-x-1">
                        <Truck className="w-4 h-4" />
                        <p>Theo dõi đơn hàng</p>
                    </div>
                    <Separator orientation="vertical" className="bg-gray-500" />
                    <p>Chính sách</p>
                    <Separator orientation="vertical" className="bg-gray-500" />
                    <p>Thanh toán</p>
                </div>

            </ div>

            <Separator />

            {/* {Phần thanh logo và input} */}
            <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                    <Image src="/favicon.ico" alt="Logo" width={40} height={40} unoptimized
                        className="object-contain" />
                    <Separator orientation="vertical" className="bg-orange-500" />
                    <div>
                        <p className="font-bold text-xl">T++ Store</p>
                        <p className="text-xs text-orange-500">TECHNOLORY</p>
                    </div>
                </div>

                {/* {khung search} */}
                <div className="w-2/3 mt-3 flex focus-within:ring-1 focus-within:ring-orange-500 ring-1 ring-gray-400 rounded-3xl items-center px-2 py-1">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Tìm kiếm..."
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none" />

                    <Button
                        variant="link"
                        size="icon"
                        className="size-8"
                        onClick={handelSearch}>
                        <Search />
                    </Button>


                </div>

                <div className="flex space-x-4">
                    <Facebook className="w-5 h-5 text-orange-500" />
                    <Twitter className="w-5 h-5 text-orange-500" />
                    <Instagram className="w-5 h-5 text-orange-500" />
                </div>
            </div>

            {/* {PHần menu} */}
            <div className="flex justify-between mt-6">

                {/* {dorp menu} */}
                <div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button className="w-40">Danh mục</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-44 space-y-5 p-6">
                            <DropdownMenuItem>
                                Loa Bluetooth
                            </DropdownMenuItem>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>Máy ảnh</DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                    <DropdownMenuSubContent className="ml-6">
                                        <DropdownMenuItem>Sony</DropdownMenuItem>
                                        <DropdownMenuItem>Nikon</DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>More...</DropdownMenuItem>
                                    </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                            </DropdownMenuSub>
                            <DropdownMenuItem>
                                Ổ cứng
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                Gia dụng
                            </DropdownMenuItem>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>Ti vi</DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                    <DropdownMenuSubContent className="ml-6">
                                        <DropdownMenuItem>Sony</DropdownMenuItem>
                                        <DropdownMenuItem>SamSung</DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>Xiaomi</DropdownMenuItem>
                                    </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                            </DropdownMenuSub>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* {menu giữa} */}
                <div className="flex  items-center justify-center">
                    <ul className="flex space-x-8 text-gray-800 font-extrabold text-[clamp(0.5rem,1.5vw,2.5rem)]">
                        <li><Link href="">Trang chủ</Link></li>
                        <li><Link href="">Giới thiệu</Link></li>
                        <li><Link href="">Sản phẩm</Link></li>
                        <li><Link href="">Tin tức</Link></li>
                        <li><Link href="">Liên hệ</Link></li>

                    </ul>
                </div>

                {/* {icon bên trái user, love, cart} */}
                <div className="flex space-x-4">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link href="/login">
                                <User className="w-5 h-5" />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                            <p>Đăng nhập</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link href="/login">
                                <Heart className="w-5 h-5" />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                            <p>Yêu thích</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link href="/login">
                                <ShoppingCart className="w-5 h-5" />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                            <p>Giỏ hàng</p>
                        </TooltipContent>
                    </Tooltip>

                </div>

            </div>

        </div >
    )
}