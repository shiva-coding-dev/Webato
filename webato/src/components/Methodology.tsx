import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
    {
        id: "1",
        title: "Do you offer custom designs?",
        content:
            "Yes, absolutely. While we have a library of premium templates, we specialize in bespoke website design tailored to your specific brand identity and business goals.",
    },
    {
        id: "2",
        title: "How long does a project take?",
        content:
            "Timeline varies by complexity. A template-based launch can be ready in 1-2 weeks, while custom designs typically take 4-8 weeks from concept to deployment.",
    },
    {
        id: "3",
        title: "Is hosting included?",
        content:
            "We offer managed hosting solutions that are optimized for speed and security, or we can deploy to your preferred hosting provider.",
    },
    {
        id: "4",
        title: "Can I update the content myself?",
        content:
            "Yes. We build primarily on user-friendly CMS platforms or provide an admin dashboard so you can easily update text, images, and products without coding.",
    },
    {
        id: "5",
        title: "What is your pricing model?",
        content:
            "We offer both project-based pricing and subscription models to fit different needs and budgets. Contact us for a detailed quote.",
    },
    {
        id: "6",
        title: "Do you provide ongoing support?",
        content:
            "Yes, we offer maintenance packages to ensure your website stays secure, up-to-date, and performing optimally after launch.",
    }
];

export function Methodology() {
    return (
        <div className="w-full bg-transparent py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-16 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                            Frequently Asked Questions
                        </h2>
                    </div>
                    <Accordion type="single" defaultValue="1" collapsible className="w-full">
                        {items.map((item) => (
                            <AccordionItem value={item.id} key={item.id} className="last:border-b border-gray-200">
                                <AccordionTrigger className="text-left pl-6 md:pl-10 overflow-hidden text-gray-400 duration-200 hover:no-underline cursor-pointer group data-[state=open]:text-black [&>svg]:hidden">
                                    <div className="flex flex-1 items-start gap-6 md:gap-10 py-2">
                                        <p className="text-sm font-mono pt-2 md:pt-4 text-gray-300 group-data-[state=open]:text-black transition-colors">{item.id.padStart(2, '0')}</p>
                                        <h1
                                            className={`uppercase text-xl md:text-3xl font-light tracking-tight`}
                                        >
                                            {item.title}
                                        </h1>
                                    </div>
                                </AccordionTrigger>

                                <AccordionContent className="text-gray-500 pb-8 pl-14 md:pl-24 pr-4 md:pr-12 text-lg leading-relaxed">
                                    {item.content}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </div>
    );
}
