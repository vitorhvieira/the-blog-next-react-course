"use client";

import { deletePostAction } from "@/actions/post/delete-post-action";
import { Dialog } from "@/components/Dialog";
import { Trash2Icon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "react-toastify";

type Props = {
  title: string;
  id: string;
};

export function DeletePostButton({ id, title }: Props) {
  const [isPending, startTransistion] = useTransition();
  const [showDialog, setShowDialog] = useState(false);

  function handleClick() {
    setShowDialog(true);
  }

  function handleConfirm() {
    toast.dismiss();
    startTransistion(async () => {
      const result = await deletePostAction(id);
      setShowDialog(false);
      console.log(result);

      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Post apagado com sucesso!");
    });
  }
  return (
    <>
      <button
        className="text-red-500 cursor-pointer [&_svg]:w-5 [&_svg]:h-5 hover:scale-120 transition hover:text-red-700 disabled:text-slate-600 disabled:cursor-not-allowed"
        aria-label={`Apagar post: ${title}`}
        title={`Apagar post: ${title}`}
        onClick={handleClick}
        disabled={isPending}
      >
        <Trash2Icon />
      </button>
      {showDialog && (
        <Dialog
          isVisible={showDialog}
          title="Apagar post?"
          content={`Tem certeza que dejsa apagar o post: ${title}?`}
          onCancel={() => setShowDialog(false)}
          onConfirm={handleConfirm}
          disabled={isPending}
        />
      )}
    </>
  );
}
