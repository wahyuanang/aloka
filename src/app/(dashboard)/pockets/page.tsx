'use client';

import * as React from 'react';
import Link from 'next/link';
import { useFinance } from '@/context/FinanceContext';
import { formatRupiah, formatPercentage } from '@/lib/formatters';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconRenderer } from '@/components/shared/IconRenderer';
import { EmptyState } from '@/components/shared/EmptyState';
import { PocketModal } from '@/components/forms/PocketModal';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Pocket } from '@/types/finance';
import {
  Wallet,
  Plus,
  ArrowRight,
  TrendingUp,
  Target,
  Edit2,
  Trash2,
  Lock,
} from 'lucide-react';

export default function PocketsPage() {
  const { pockets, summary, deletePocket } = useFinance();
  const [isPocketModalOpen, setIsPocketModalOpen] = React.useState(false);
  const [pocketToEdit, setPocketToEdit] = React.useState<Pocket | null>(null);
  const [pocketToDelete, setPocketToDelete] = React.useState<Pocket | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDeleteConfirm = async () => {
    if (!pocketToDelete) return;
    setIsDeleting(true);
    await deletePocket(pocketToDelete.id);
    setIsDeleting(false);
    setPocketToDelete(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Kantong Dana (Pockets)
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Pisahkan dan kelola pos anggaran Anda secara terstruktur dan terukur.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setPocketToEdit(null);
            setIsPocketModalOpen(true);
          }}
          leftIcon={<Plus className="h-4 w-4 stroke-[2.5]" />}
        >
          Buat Kantong Baru
        </Button>
      </div>

      {/* Summary Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 p-6 sm:p-8 text-white shadow-xl shadow-blue-500/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-100">
            Total Alokasi Seluruh Kantong
          </span>
          <div className="text-3xl sm:text-4xl font-black font-number mt-1 tracking-tight">
            {formatRupiah(summary.total_balance)}
          </div>
          <p className="mt-1 text-xs text-blue-100/80">
            Terbagi dalam {pockets.length} kantong aktif
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            className="bg-white/15 text-white hover:bg-white/25 border-white/20"
            onClick={() => {
              setPocketToEdit(null);
              setIsPocketModalOpen(true);
            }}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Tambah Kantong
          </Button>
        </div>
      </div>

      {/* Pockets Grid */}
      {pockets.length === 0 ? (
        <EmptyState
          icon="Wallet"
          title="Belum Ada Kantong Dana"
          description="Buat kantong baru untuk memisahkan uang makan, tabungan, tagihan, dan operasional."
          actionLabel="Buat Kantong Pertama"
          onAction={() => {
            setPocketToEdit(null);
            setIsPocketModalOpen(true);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pockets.map((pocket) => (
            <div
              key={pocket.id}
              className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900"
            >
              <div>
                {/* Header: Icon, Name & Actions */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                      style={{ backgroundColor: pocket.color }}
                    >
                      <IconRenderer name={pocket.icon} size={24} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-base text-zinc-900 dark:text-zinc-100">
                        {pocket.name}
                      </h3>
                      <p className="truncate text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {pocket.description || 'Kantong Finansial'}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setPocketToEdit(pocket);
                        setIsPocketModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
                      title="Edit kantong"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    {!pocket.is_default ? (
                      <button
                        onClick={() => setPocketToDelete(pocket)}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        title="Hapus kantong"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : (
                      <span className="p-1.5 text-zinc-300 dark:text-zinc-600" title="Kantong Default">
                        <Lock className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Saldo Current */}
                <div className="mt-6 rounded-2xl bg-zinc-50/80 p-4 dark:bg-zinc-800/40">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Saldo Tersedia
                  </span>
                  <div className="text-2xl font-black font-number text-zinc-900 dark:text-zinc-50 mt-0.5">
                    {formatRupiah(pocket.current_balance)}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/50 dark:border-zinc-700/40">
                    <span>{pocket.transaction_count} aktivitas tercatat</span>
                    {pocket.is_default && <span className="font-semibold text-blue-600 dark:text-blue-400">Default</span>}
                  </div>
                </div>

                {/* Target Progress Bar */}
                {pocket.target_amount > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Target className="h-3.5 w-3.5" />
                        <span>Target: {formatRupiah(pocket.target_amount)}</span>
                      </div>
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        {formatPercentage(pocket.progress_percentage)}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, pocket.progress_percentage)}%`,
                          backgroundColor: pocket.color,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Detail Link */}
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                  href={`/pockets/${pocket.id}`}
                  className="flex items-center justify-between text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                >
                  <span>Lihat Riwayat & Detail</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pocket Create / Edit Modal */}
      <PocketModal
        isOpen={isPocketModalOpen}
        onClose={() => {
          setIsPocketModalOpen(false);
          setPocketToEdit(null);
        }}
        pocketToEdit={pocketToEdit}
      />

      {/* Pocket Delete Dialog */}
      <ConfirmDialog
        isOpen={Boolean(pocketToDelete)}
        onClose={() => setPocketToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Hapus Kantong Dana Ini?"
        description={`Apakah Anda yakin ingin menghapus kantong "${pocketToDelete?.name}"? Pastikan kantong tidak memiliki riwayat transaksi aktif.`}
        confirmText="Ya, Hapus Kantong"
        isLoading={isDeleting}
      />
    </div>
  );
}
