import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  LogOut,
  FileSpreadsheet,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { googleSignIn, logout } from '../lib/googleAuth';
import {
  exportPresentationToGoogleSlides,
  ExportResult,
} from '../lib/googleSlidesExport';
import { SLIDES_DATA, STUDENTS_PLAN } from '../data/slidesData';

interface GoogleSlidesModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  accessToken: string | null;
  onAuthSuccess: (user: User, token: string) => void;
  onLogout: () => void;
}

export const GoogleSlidesModal: React.FC<GoogleSlidesModalProps> = ({
  isOpen,
  onClose,
  user,
  accessToken,
  onAuthSuccess,
  onLogout,
}) => {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);

  const handleSignIn = async () => {
    setErrorMsg(null);
    setIsSigningIn(true);
    try {
      const res = await googleSignIn();
      if (res) {
        onAuthSuccess(res.user, res.accessToken);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la connexion avec Google.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleConfirmExport = async () => {
    if (!accessToken) {
      setErrorMsg('Veuillez vous reconnecter pour autoriser Google Slides.');
      return;
    }
    setErrorMsg(null);
    setIsExporting(true);
    setProgressMsg('Préparation du deck...');
    try {
      const result = await exportPresentationToGoogleSlides(
        accessToken,
        setProgressMsg
      );
      setExportResult(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Impossible de créer la présentation Google Slides.'
      );
    } finally {
      setIsExporting(false);
      setProgressMsg('');
    }
  };

  const handleSignOut = async () => {
    await logout();
    setExportResult(null);
    setErrorMsg(null);
    onLogout();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gslides-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0A365E] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3
                  id="gslides-modal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Exporter vers Google Slides
                </h3>
                <p className="mt-1 text-xs text-sky-200/80">
                  Crée une présentation complète de {SLIDES_DATA.length} diapositives dans votre compte Google.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="rounded-lg p-2 text-sky-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {!accessToken ? (
                <div className="space-y-4 rounded-xl border border-white/10 bg-[#072644] p-5">
                  <p className="text-sm leading-relaxed text-sky-100">
                    Connectez votre compte Google pour générer automatiquement la présentation{' '}
                    <span className="font-semibold text-[#FDE04F]">
                      « Le Mondial 2030 au Maroc »
                    </span>{' '}
                    au format 16:9 avec les {SLIDES_DATA.length} diapositives réparties entre les {STUDENTS_PLAN.length} étudiants.
                  </p>
                  <div className="flex justify-start">
                    <button
                      type="button"
                      onClick={handleSignIn}
                      disabled={isSigningIn}
                      className="gsi-material-button"
                    >
                      <div className="gsi-material-button-content-wrapper">
                        <div className="gsi-material-button-icon">
                          <svg
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            style={{ display: 'block' }}
                          >
                            <path
                              fill="#EA4335"
                              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                              fill="#4285F4"
                              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                            <path fill="none" d="M0 0h48v48H0z" />
                          </svg>
                        </div>
                        <span className="gsi-material-button-contents">
                          {isSigningIn
                            ? 'Connexion en cours...'
                            : 'Sign in with Google'}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              ) : exportResult ? (
                <div className="space-y-4 rounded-xl border border-emerald-400/30 bg-emerald-950/35 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-semibold text-white">
                        Présentation créée avec succès dans Google Slides
                      </p>
                      <p className="mt-1 text-xs text-sky-100/85">
                        {exportResult.slideCount} diapositives ont été enregistrées sur votre compte.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={exportResult.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FDE04F] px-4 py-2 text-sm font-bold text-[#072644] hover:bg-[#FBCD2D] transition-colors whitespace-nowrap"
                    >
                      Ouvrir dans Google Slides
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setExportResult(null)}
                      className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      Créer une nouvelle copie
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 rounded-xl border border-white/10 bg-[#072644] p-5">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <div className="min-w-0">
                      <p className="text-xs text-sky-200/75">Compte connecté</p>
                      <p className="truncate text-sm font-semibold text-white">
                        {user?.displayName || user?.email || 'Utilisateur Google'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Déconnexion
                    </button>
                  </div>

                  {/* Explicit confirmation before mutating Google Slides data */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#FDE04F]">
                      <FileSpreadsheet className="h-4 w-4 shrink-0" />
                      <span>Confirmation de création dans Google Slides</span>
                    </div>
                    <p className="text-xs leading-relaxed text-sky-100/90">
                      Cette action va créer une nouvelle présentation intitulée{' '}
                      <span className="font-semibold text-white">
                        « Le Mondial 2030 au Maroc — EST C (2026-2027) »
                      </span>{' '}
                      contenant {SLIDES_DATA.length} diapositives formatées (fond bleu marine, titres, points clés et répartition des {STUDENTS_PLAN.length} étudiants) dans votre espace Google Slides.
                    </p>
                  </div>

                  {isExporting && (
                    <div className="flex items-center gap-2.5 rounded-lg bg-white/5 px-3 py-2 text-xs text-sky-100">
                      <Loader2 className="h-4 w-4 animate-spin text-[#FDE04F]" />
                      <span>{progressMsg}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isExporting}
                      className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-sky-100 hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmExport}
                      disabled={isExporting}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#C12B2A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D73029] disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      {isExporting ? 'Export en cours...' : `Confirmer et créer (${SLIDES_DATA.length} diapositives)`}
                    </button>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/50 p-3.5 text-xs text-red-100">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <p className="leading-relaxed">{errorMsg}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
