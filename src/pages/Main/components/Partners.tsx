import { Typography } from "@shared";
import PartnerItem from "./PartnerItem";

const data = {
    id: "main",
    layout: {
        partners: { order: 1 },
        redactor: { order: 2 },
        content: { order: 3, flex: 2 },
        magazines: { order: 4 },
    },
    partners: {
        title: "Журнал представлен в научных системах",
        items: [
            {
                id: "elibrary",
                name: "Научная электронная библиотека",
                link: "#",
                logo: "https://rlst.by/wp-content/uploads/2021/05/elibrary_fb.png",
            },
        ],
    },
} as const;

const Partners = () => {
    return (
        <div className="rounded-lg border border-border bg-gg">
            <Typography.H3 className="border-b border-border px-6 py-6 text-center font-bold text-text-primary">
                {data.partners.title}
            </Typography.H3>
            <div className="flex max-h-[500px] flex-col gap-4 overflow-y-auto p-6">
                {data.partners.items.map((partner) => (
                    <PartnerItem key={partner.id} item={partner} />
                ))}
            </div>
        </div>
    );
};

export default Partners;
