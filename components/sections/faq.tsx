import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { ArrowUpRight } from "lucide-react"
import JsonLd from "@/components/json-ld"

const faqs = [
    {
        value: "pasang",
        question: "Beli aki di sini dipasangin gratis gak?",
        answer: "Gratis! Kami pasang langsung di tempat. Bahkan bisa kami antar sekalian pasang ke lokasi Anda, teknisi kami yang mengerjakan sampai kendaraan siap jalan lagi.",
    },
    {
        value: "garansi",
        question: "Ada garansi berapa lama ya?",
        answer: "Semua aki di sini bergaransi resmi, mulai dari 1 bulan sampai 12 bulan tergantung merek dan tipenya. Garansi berlaku selama aki masih dalam kondisi pemakaian normal.",
    },
    {
        value: "buka",
        question: "Tokonya buka jam berapa aja?",
        answer: "Kami melayani 24 jam setiap hari (termasuk hari libur) untuk layanan aki panggilan, antar pasang, dan darurat area Jogja & Bantul via WhatsApp. Anda juga bisa datang langsung ke toko kami di Pleret, Bantul.",
    },
    {
        value: "setrum",
        question: "Apakah melayani setrum/cas aki dan jumper aki panggilan?",
        answer: "Ya, kami melayani jasa setrum/cas aki mobil maupun jumper aki panggilan 24 jam untuk area Jogja, Bantul, dan sekitarnya. Teknisi akan mengecek kondisi aki terlebih dahulu apakah masih layak disetrum atau perlu diganti.",
    },
    {
        value: "tukar-tambah",
        question: "Apakah bisa tukar tambah dengan aki lama?",
        answer: "Bisa! Dengan tukar tambah aki bekas mobil Anda, harga aki baru menjadi jauh lebih hemat. Nilai potongan menyesuaikan kapasitas (Ah) dan kondisi aki lama Anda.",
    },
    {
        value: "antar",
        question: "Kalau mobil saya mogok di jalan, bisa diantar?",
        answer: "Bisa! Langsung telepon atau WA ke nomor kami dan kirim lokasi Anda. Teknisi kami siap berangkat membawa aki yang sesuai dan langsung pasang di lokasi tanpa biaya tambahan.",
    },
    {
        value: "cek",
        question: "Bisa minta cek kondisi aki dulu sebelum beli?",
        answer: "Bisa, malah kami sarankan dicek dulu. Kami memiliki alat tester untuk mengecek tegangan dan kondisi aki secara gratis, sehingga Anda tahu pasti apakah perlu ganti atau cukup di-charge.",
    },
    {
        value: "bayar",
        question: "Pembayarannya gimana? Bisa transfer atau cash?",
        answer: "Fleksibel — bisa cash langsung atau transfer bank. Untuk layanan antar pasang, pembayaran dilakukan setelah pemasangan selesai dan kendaraan sudah menyala normal.",
    },
];

const whatsappUrl = `https://wa.me/6281354007400?text=${encodeURIComponent('Halo Siswanto Aki, saya punya pertanyaan tentang aki mobil')}`;

export default function FaqSections() {
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
            },
        })),
    };

    return (
        <section className="py-10 lg:py-14 bg-background">
            <JsonLd data={faqSchema} />
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Sticky Header */}
                    <div className="lg:col-span-4 lg:sticky lg:top-24">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2.5">
                            FAQ
                        </p>
                        <h2 className="font-bold tracking-tight leading-[1.1] text-3xl lg:text-4xl text-foreground text-balance">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                            Pertanyaan yang sering ditanyakan pelanggan kami.
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                        >
                            Tanya langsung via WhatsApp
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Right Hairline Accordion */}
                    <div className="lg:col-span-8">
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full border-t border-border divide-y divide-border"
                        >
                            {faqs.map((item) => (
                                <AccordionItem key={item.value} value={item.value} className="border-b-0">
                                    <AccordionTrigger className="py-4 hover:no-underline text-sm lg:text-[15px] font-semibold text-left text-foreground hover:text-primary transition-colors">
                                        {item.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground text-sm pb-4 pt-0 leading-relaxed max-w-2xl">
                                        {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    )
}
