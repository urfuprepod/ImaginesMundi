import { GRID_CLASSNAME } from "../../constants";
import type { AdminFile } from "@entities";
import FileItem from "../FileItem";

type Props = {
    files: AdminFile[];
};

const FilesList = ({ files }: Props) => {
    return (
        <ul className={GRID_CLASSNAME} aria-label="Файлы">
            {files.map((file) => (
                <li key={file.path} className="min-w-0">
                    <FileItem file={file} />
                </li>
            ))}
        </ul>
    );
};

export default FilesList;
