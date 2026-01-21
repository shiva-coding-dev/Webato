import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Do you offer custom designs?",
        answer: "Yes, absolutely. While we have a library of premium templates, we specialize in bespoke website design tailored to your specific brand identity and business goals.",
    },
    {
        question: "How long does a project take?",
        answer: "Timeline varies by complexity. A template-based launch can be ready in 1-2 weeks, while custom designs typically take 4-8 weeks from concept to deployment.",
    },
    {
        question: "Is hosting included?",
        answer: "We offer managed hosting solutions that are optimized for speed and security, or we can deploy to your preferred hosting provider.",
    },
    {
        question: "Can I update the content myself?",
        answer: "Yes. We build primarily on user-friendly CMS platforms or provide an admin dashboard so you can easily update text, images, and products without coding.",
    },
];

export function FAQ() {
    return (
        <div className="w-full bg-gray-50 py-24 border-t border-gray-200">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Frequently Asked Questions
                    </h2>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                            <AccordionTrigger className="text-lg font-medium text-gray-900 py-6 hover:no-underline hover:text-gray-600 transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-500 pb-6 text-base leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
}
