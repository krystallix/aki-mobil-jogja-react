"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { createClient } from "@/lib/supabase/client";
import { AkiLamaData } from "@/lib/supabase/types";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { Loader2, Search, CheckCircle2, BatteryCharging, Repeat2, Trash2, Plus, Clock, Save } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

const formatRupiah = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const formatDate = (d: string | undefined) => {
    if (!d) return "-";
    return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

export default function AkiLamaPage() {
    const supabase = createClient();
    const [akiLamaList, setAkiLamaList] = useState<AkiLamaData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterStatus, setFilterStatus] = useState<'semua' | 'belum_dijual' | 'terjual'>('semua');

    // Dialog state for manual addition
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [keterangan, setKeterangan] = useState("");
    const [nilai, setNilai] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    // Dialog state for delete
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        fetchAkiLama();
    }, []);

    const fetchAkiLama = async () => {
        try {
            setIsLoading(true);
            const { data, error } = await supabase
                .from('aki_lama')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setAkiLamaList(data || []);
        } catch (error) {
            console.error("Error fetching aki lama:", error);
            toast.error("Gagal memuat data aki lama");
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleStatus = async (item: AkiLamaData) => {
        const newStatus = item.status === 'belum_dijual' ? 'terjual' : 'belum_dijual';
        try {
            const { error } = await supabase
                .from('aki_lama')
                .update({ 
                    status: newStatus,
                    updated_at: new Date().toISOString()
                })
                .eq('id', item.id);

            if (error) throw error;
            
            setAkiLamaList(akiLamaList.map(a => a.id === item.id ? { ...a, status: newStatus } : a));
            toast.success(`Status diubah menjadi ${newStatus === 'terjual' ? 'Terjual' : 'Belum Dijual'}`);
        } catch (error) {
            console.error(error);
            toast.error("Gagal mengubah status");
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            const { error } = await supabase.from('aki_lama').delete().eq('id', deleteId);
            if (error) throw error;
            
            setAkiLamaList(akiLamaList.filter(a => a.id !== deleteId));
            toast.success("Data berhasil dihapus");
            setIsDeleteOpen(false);
            setDeleteId(null);
        } catch (error) {
            console.error(error);
            toast.error("Gagal menghapus data");
        }
    };

    const handleAddManual = async () => {
        if (!keterangan.trim() || !nilai) {
            toast.error("Keterangan dan nilai wajib diisi");
            return;
        }

        try {
            setIsSaving(true);
            const { data, error } = await supabase.from('aki_lama').insert([{
                keterangan,
                nilai: parseInt(nilai.replace(/\D/g, '') || "0", 10),
                status: 'belum_dijual'
            }]).select();

            if (error) throw error;

            if (data && data.length > 0) {
                setAkiLamaList([data[0], ...akiLamaList]);
            }
            toast.success("Aki lama berhasil ditambahkan");
            setIsAddOpen(false);
            setKeterangan("");
            setNilai("");
        } catch (error) {
            console.error(error);
            toast.error("Gagal menambahkan data");
        } finally {
            setIsSaving(false);
        }
    };

    const filteredList = akiLamaList.filter(item => {
        const matchSearch = item.keterangan.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.transaction_id && item.transaction_id.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchStatus = filterStatus === 'semua' || item.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const totalUnsold = akiLamaList.filter(a => a.status === 'belum_dijual').reduce((sum, a) => sum + a.nilai, 0);
    const countUnsold = akiLamaList.filter(a => a.status === 'belum_dijual').length;

    return (
        <DashboardLayout>
            <ScrollArea className="h-[calc(100vh-var(--header-height))]">
                <div className="p-4 md:p-6 lg:p-8 space-y-6 w-full">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Used Battery Stock</h1>
                            <p className="text-sm text-muted-foreground mt-1 font-medium">Manage trade-in scrap batteries or add manual stock items.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button onClick={() => setIsAddOpen(true)} className="rounded-lg font-bold px-4 bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Manual Item
                            </Button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border border-neutral-200/80 dark:border-border/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] rounded-2xl bg-white dark:bg-card overflow-hidden">
                            <CardContent className="p-5 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
                                    <BatteryCharging className="w-6 h-6 text-foreground" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Total Valuation (Unsold)</p>
                                    <p className="text-2xl font-black text-foreground font-mono">{formatRupiah(totalUnsold)}</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border border-neutral-200/80 dark:border-border/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] rounded-2xl bg-white dark:bg-card overflow-hidden">
                            <CardContent className="p-5 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
                                    <Repeat2 className="w-6 h-6 text-foreground" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Total Quantity (Unsold)</p>
                                    <p className="text-2xl font-black text-foreground font-mono">{countUnsold} Units</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Filters & List */}
                    <Card className="border border-neutral-200/80 dark:border-border/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] rounded-2xl bg-white dark:bg-card overflow-hidden">
                        <div className="p-4 border-b border-neutral-200/60 dark:border-border/40 bg-white dark:bg-card flex flex-col sm:flex-row gap-3 items-center justify-between">
                            <div className="relative w-full sm:max-w-xs">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                                <Input 
                                    placeholder="Search description or Tx ID..." 
                                    className="pl-9 h-9 rounded-lg border-neutral-200 text-xs bg-neutral-50 dark:bg-neutral-900"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex p-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/60 dark:border-neutral-700/60 w-full sm:w-auto">
                                <Button 
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className={`flex-1 sm:flex-none h-7 py-1 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${filterStatus === 'semua' ? 'bg-white dark:bg-card text-neutral-900 dark:text-neutral-100 shadow-xs hover:bg-white' : 'text-neutral-500 hover:text-neutral-900 hover:bg-transparent'}`}
                                    onClick={() => setFilterStatus('semua')}
                                >All</Button>
                                <Button 
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className={`flex-1 sm:flex-none h-7 py-1 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${filterStatus === 'belum_dijual' ? 'bg-white dark:bg-card text-neutral-900 dark:text-neutral-100 shadow-xs hover:bg-white' : 'text-neutral-500 hover:text-neutral-900 hover:bg-transparent'}`}
                                    onClick={() => setFilterStatus('belum_dijual')}
                                >Unsold</Button>
                                <Button 
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className={`flex-1 sm:flex-none h-7 py-1 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${filterStatus === 'terjual' ? 'bg-white dark:bg-card text-neutral-900 dark:text-neutral-100 shadow-xs hover:bg-white' : 'text-neutral-500 hover:text-neutral-900 hover:bg-transparent'}`}
                                    onClick={() => setFilterStatus('terjual')}
                                >Sold</Button>
                            </div>
                        </div>

                        <div className="p-0">
                            {isLoading ? (
                                <div className="divide-y divide-neutral-100 dark:divide-border/40">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                        <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-5 gap-4">
                                            <div className="space-y-2 flex-1 w-full">
                                                <div className="flex items-center gap-2">
                                                    <Skeleton className="h-5 w-44" />
                                                    <Skeleton className="h-5 w-16 rounded-full" />
                                                </div>
                                                <Skeleton className="h-3.5 w-60 max-w-full" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Skeleton className="h-8 w-24 rounded-lg" />
                                                <Skeleton className="h-8 w-8 rounded-lg" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : filteredList.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                                    <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3 text-neutral-400">
                                        <BatteryCharging className="w-6 h-6" />
                                    </div>
                                    <p className="text-sm font-bold text-foreground">No records found</p>
                                    <p className="text-xs text-muted-foreground mt-1 max-w-sm">No used battery items matching your search query or status filter.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-neutral-100 dark:divide-border/40">
                                    {filteredList.map((item) => (
                                        <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-5 hover:bg-neutral-50/60 dark:hover:bg-muted/10 transition-colors gap-4">
                                            <div className="flex-1 min-w-0 flex items-start gap-3">
                                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.status === 'belum_dijual' ? 'bg-muted text-foreground' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'}`}>
                                                    {item.status === 'belum_dijual' ? <Clock className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <p className="font-semibold text-xs sm:text-sm leading-tight line-clamp-2 text-foreground">{item.keterangan}</p>
                                                        {item.status === 'terjual' && (
                                                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase whitespace-nowrap">Sold</span>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                                        <span className="font-mono text-[11px]">{formatDate(item.created_at)}</span>
                                                        {item.transaction_id && (
                                                            <>
                                                                <span className="w-1 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                                                                <span className="font-mono text-[10px] uppercase bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-1.5 py-0.5 rounded">{item.transaction_id.split('-').pop()}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pl-12 sm:pl-0">
                                                <div className="text-left sm:text-right">
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Value</p>
                                                    <p className={`font-bold text-xs sm:text-sm font-mono tabular-nums ${item.status === 'belum_dijual' ? 'text-neutral-900 dark:text-white' : 'text-neutral-400 line-through'}`}>
                                                        {formatRupiah(item.nilai)}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <Button 
                                                        variant={item.status === 'belum_dijual' ? "outline" : "secondary"}
                                                        className={`h-8 px-3 font-semibold text-xs rounded-lg ${item.status === 'belum_dijual' ? 'border-neutral-200 text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-300' : ''}`}
                                                        onClick={() => handleToggleStatus(item)}
                                                    >
                                                        {item.status === 'belum_dijual' ? 'Mark as Sold' : 'Revert to Unsold'}
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="h-8 w-8 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg"
                                                        onClick={() => {
                                                            setDeleteId(item.id);
                                                            setIsDeleteOpen(true);
                                                        }}
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </ScrollArea>

            {/* Modal Tambah Manual */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent className="sm:max-w-[425px] rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-extrabold tracking-tight">Add Used Battery Item</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase text-muted-foreground">Description / Battery Name</Label>
                            <Input 
                                placeholder="E.g. Scrap Battery Innova 2018" 
                                className="h-10 rounded-lg font-medium"
                                value={keterangan}
                                onChange={(e) => setKeterangan(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase text-muted-foreground">Valuation Amount (Rp)</Label>
                            <Input 
                                type="text"
                                placeholder="50.000" 
                                className="h-10 rounded-lg font-medium"
                                value={nilai}
                                onChange={(e) => {
                                    const val = e.target.value.replace(/\D/g, "");
                                    setNilai(val ? parseInt(val).toLocaleString('id-ID') : "");
                                }}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" className="rounded-lg font-semibold" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddManual} disabled={isSaving} className="rounded-lg font-semibold px-5 bg-primary hover:bg-primary/90 text-primary-foreground">
                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                            Save
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Modal Konfirmasi Hapus */}
            <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                <DialogContent className="sm:max-w-[400px] rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-extrabold tracking-tight text-destructive">Delete Item?</DialogTitle>
                    </DialogHeader>
                    <div className="py-2">
                        <p className="text-sm text-muted-foreground font-medium">This used battery record will be permanently deleted. Are you sure?</p>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="outline" className="rounded-lg font-semibold" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
                        <Button variant="destructive" className="rounded-lg font-semibold px-5" onClick={handleDelete}>
                            Yes, Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </DashboardLayout>
    );
}
