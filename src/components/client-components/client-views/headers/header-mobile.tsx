'use client'
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Menu, Search } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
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
import Link from "next/link"
import { User, Heart, ShoppingCart } from "lucide-react";
export default function () {

    // quản lý trạng thái search
    const [search, setSearch] = useState("");
    const router = useRouter();

    //class menu dùng chung 
    const classMenu = "transform transition-all duration-300 hover:translate-x-2 hover:text-orange-300"

    // sự kiện gửi dữ liệu tìm kiếm
    const handelSearch = () => {
        if (search.trim() !== "") {
            router.push(`/search?key=${encodeURIComponent(search)}`);
        }
    }
    return (
        <div className="fixed top-0 left-0 w-full z-50 bg-white md:px-20 px-3 py-2 shadow-sm flex md:hidden justify-between">
            {/* <div className="fixed top-0 left-0 w-full z-50 bg-white md:px-20 px-3 py-2 shadow-sm flex md:hidden justify-between"></div> */}
            {/* {logo và tên shop} */}
            <div className="flex items-center">
                <img src="/favicon.ico" alt="logo" className="h-8 w-8 rounded-lg" />
                <div>
                    <p className="text-2xl font-bold text-orange-500">T++ Store</p>
                    <p className="text-xs">TEAM-PHONE</p>
                </div>
            </div>

            <Sheet>
                <SheetTrigger>
                    <Menu />
                </SheetTrigger>
                <SheetContent className="max-w-80">
                    <SheetHeader>
                        <SheetTitle>Menu</SheetTitle>
                        <SheetDescription>Tùy chọn menu</SheetDescription>
                    </SheetHeader>

                    <div className="items-center mx-auto w-5/6 space-y-8">
                        <div className="flex items-center  rounded-xl ring-1 ring-gray-200 px-2 py-1 w-full focus-within:ring-orange-300 justify-between">

                            <input
                                value={search}
                                onChange={(e) => { setSearch(e.target.value) }}
                                type="text"
                                placeholder="Tìm kiếm..."
                                className=" border-none outline-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none text-black px-2 py-1 w-6/7 bg-white"
                            />

                            <Button variant="link" onClick={handelSearch} className="bg-white">
                                <Search className="h-4 w-4" />
                            </Button>


                        </div>

                        {/* {menu trong sheet} */}
                        <div>

                            <ul className="space-y-5 font-bold">
                                <div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button className="w-full">Danh mục</Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="space-y-5 w-[var(--radix-dropdown-menu-trigger-width)]">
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

                                <li className={classMenu}> Trang chủ </li>
                                <Separator />
                                <li className={classMenu}> Giới thiệu </li>
                                <Separator />
                                <li className={classMenu}> Sản phẩm
                                </li>
                                <Separator />
                                <li className={classMenu}> Tin tức
                                </li>
                                <Separator />
                                <li className={classMenu}> Liên hệ
                                </li>
                                <Separator />
                            </ul>
                        </div>
                    </div>
                    <SheetFooter>
                        <div className="flex space-x-6 justify-center">
                            <Tooltip>
                                <TooltipTrigger asChild className="hover:text-orange-500">
                                    <Link href="/login">
                                        <User className="w-5 h-5" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="bottom">
                                    <p>Đăng nhập</p>
                                </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                                <TooltipTrigger asChild className="hover:text-orange-500">
                                    <Link href="/login">
                                        <Heart className="w-5 h-5" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="bottom">
                                    <p>Yêu thích</p>
                                </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                                <TooltipTrigger asChild className="hover:text-orange-500">
                                    <Link href="/login">
                                        <ShoppingCart className="w-5 h-5" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="bottom">
                                    <p>Giỏ hàng</p>
                                </TooltipContent>
                            </Tooltip>

                        </div>
                    </SheetFooter>
                </SheetContent>

            </Sheet>
        </div >
    )
}