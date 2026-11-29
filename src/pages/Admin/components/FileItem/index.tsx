import clsx from "clsx";
import { FileText } from "lucide-react";
import { FILE_ITEM_CLASSNAME } from "../../constants";
import { useAdminFiles } from "../../hooks";
import type { AdminFile } from "@entities";

const imageExtensionPattern = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;

type Props = {
    file: AdminFile;
};

const FileItem = ({ file }: Props) => {
    const isImage = imageExtensionPattern.test(file.path.split(/[?#]/, 1)[0]);
    const isSelected = useAdminFiles((state) => state.activeFilesId.includes(file.path));
    const makeFilesActive = useAdminFiles((state) => state.makeFilesActive);
    const removeFilesFromActive = useAdminFiles((state) => state.removeFilesFromActive);

    const handleSelect = () => {
        if (isSelected) {
            removeFilesFromActive([file.path]);
        } else {
            makeFilesActive(file.path);
        }
    };

    return (
        <>
            <button
                type="button"
                className={clsx(
                    FILE_ITEM_CLASSNAME,
                    isSelected
                        ? "border-sky-400 bg-sky-100"
                        : "border-transparent hover:bg-sky-50",
                )}
                aria-pressed={isSelected}
                onClick={handleSelect}
            >
                <span className="relative flex aspect-square w-full items-center justify-center">
                    {isImage ? (
                        <img className="absolute inset-0 h-full w-full object-cover" src={file.path} alt="" />
                    ) : (
                        <FileText size={40} aria-hidden="true" />
                    )}
                </span>
                <span className="w-full truncate p-3 text-text-strong" title={file.name}>
                    {file.name}
                </span>
            </button>
        </>
    );
};

export default FileItem;
