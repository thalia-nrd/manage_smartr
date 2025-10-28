import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@radix-ui/react-dialog";
import React from "react";
import PdfViewerDialog from "./PdfViewerDialog";
import { PdfIcon } from "@/components/common/PdfIcon";

interface PdfItem {
    name: string;
    size?: number;
    url: string;
}

interface PDFListContextValue {
    pdfs: PdfItem[];
}

const pdfsSampleData: PdfItem[] = [
    {
        name: "long_pdf_document.pdf",
        size: 1024,
        url: "/dummy_1.pdf",
    },
    {
        name: "long_pdf_document.pdf",
        size: 2048,
        url: "/dummy_2.pdf",
    },
    {
        name: "long_pdf_documentgfggcggfxgfxgfxgfxgfxgfxgfxgfxgfxgfxgfxfgxgfxgfgxgf.pdf",
        size: 512,
        url: "/dummy3.pdf",
    },
    {
        name: "long_pdf_document.pdf",
        size: 4096,
        url: "/dummy_4.pdf",
    },
];

export const PdfListContext = () => {

    const PdfListContextValue = React.createContext<PDFListContextValue>({
        pdfs: pdfsSampleData,
        // todo: replace sample data with real data from backend
    });

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    icon={<PdfIcon size="lg" className="text-red-500" />}
                    href={pdfsSampleData}
                    variant="link"
                    size="xl"
                    className="text-black"
                >
                    View
                </Button>
                {/* todo: implement PDF trigger */}

            </DialogTrigger>
            <DialogContent>
                <div className="flex flex-col bg-white border-2 border-gray-50 pl-6 px-2 py-2 rounded-md shadow-md w-96">
                    {pdfsSampleData.map((pdf, index) => (
                        <div key={index} className="flex flex-row justify-between gap-3 items-center my-2">
                            <PdfIcon size="sm" className="text-red-500" />
                            <p className="text-sm text-gray-700 flex-1 text-ellipsis overflow-hidden">{pdf.name}</p>
                            {pdf.size && <p className="text-sm text-gray-500">{pdf.size}MB</p>}

                            <PdfViewerDialog
                                file={pdf.url}
                                name={pdf.name}
                                children={
                                    <Button variant="link" size="md">
                                        Preview
                                    </Button>
                                }
                            />
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
};