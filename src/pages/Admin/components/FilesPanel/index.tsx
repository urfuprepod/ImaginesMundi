import { Boxes, CircleChevronLeft, CircleChevronRight, X } from "lucide-react";
import { useAdminFilesQuery } from "@entities";
import { useAdminFiles } from "../../hooks";
import FilesList from "../FilesList";
import FilesUploadingButton from "../FilesUploadingButton";
import FileSystemButton from "../FileSystemButton";

type Props = {
    category: string;
};

const FilesPanel = ({ category }: Props) => {
    const { data: files = [], isPending, isError } = useAdminFilesQuery(category);
    const activeFilesId = useAdminFiles((state) => state.activeFilesId);
    const makeFilesActive = useAdminFiles((state) => state.makeFilesActive);
    const selectedIds = activeFilesId.filter((id) => files.some((file) => file.path === id));
    const activeIndex = files.findIndex((file) => file.path === selectedIds[0]);
    const previousFile = selectedIds.length === 1 ? files[activeIndex - 1] : undefined;
    const nextFile = selectedIds.length < 2 ? files[activeIndex + 1] : undefined;

    const selectPreviousFile = () => {
        if (previousFile) {
            makeFilesActive(previousFile.path);
        }
    };

    const selectNextFile = () => {
        if (nextFile) {
            makeFilesActive(nextFile.path);
        }
    };

    return (
        <section aria-label={category === "images" ? "Изображения" : "Файлы выпусков"}>
            <div className="flex gap-3 border-b border-solid border-b-[#B7C3D2] px-6 py-4">
                <FileSystemButton
                    Icon={CircleChevronLeft}
                    hint="Предыдущий элемент"
                    isDisabled={!previousFile}
                    onClick={selectPreviousFile}
                />
                <FileSystemButton
                    Icon={CircleChevronRight}
                    hint="Следующий элемент"
                    isDisabled={!nextFile}
                    onClick={selectNextFile}
                />
                <FilesUploadingButton />
                <FileSystemButton
                    Icon={X}
                    hint="Удалить файл(-ы)"
                    isDisabled
                    colorIcon="red"
                />
                <FileSystemButton
                    Icon={Boxes}
                    hint="Выбрать все файлы"
                    isDisabled={files.length === 0}
                    onClick={() => makeFilesActive(files.map((file) => file.path))}
                />
            </div>
            <div className="py-6 px-8">
                {isPending && <p role="status">Загрузка файлов…</p>}
                {isError && <p role="alert">Не удалось загрузить файлы</p>}
                {files.length > 0 && <FilesList files={files} />}
                {!isPending && !isError && files.length === 0 && (
                    <p>Файлов пока нет</p>
                )}
            </div>
        </section>
    );
};

export default FilesPanel;
