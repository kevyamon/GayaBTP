interface ApiErrorPayload {
  message?: string;
  error?: {
    code?: string;
    message?: string;
  };
}

interface HttpLikeError {
  code?: string;
  message?: string;
  response?: {
    status?: number;
    data?: ApiErrorPayload;
  };
}

const DEFAULT_ERROR_MESSAGE =
  'Une erreur est survenue. Veuillez réessayer dans un instant.';

const TECHNICAL_PATTERNS: Array<{ pattern: RegExp; message: string }> = [
  {
    pattern: /timeout of \d+ms exceeded|econnaborted|timed?\s*out/i,
    message:
      'Le serveur met un peu plus de temps que prévu à répondre. Veuillez réessayer dans quelques secondes.',
  },
  {
    pattern: /network error|err_network|failed to fetch|load failed/i,
    message:
      'Connexion au serveur impossible. Vérifiez votre connexion Internet et réessayez.',
  },
  {
    pattern: /request failed with status code (\d+)/i,
    message: '',
  },
  {
    pattern: /axioserror|unexpected token|json\.parse|syntaxerror|typeerror/i,
    message: DEFAULT_ERROR_MESSAGE,
  },
];

const STATUS_MESSAGES: Record<number, string> = {
  400: 'Certaines informations saisies semblent invalides. Veuillez vérifier le formulaire.',
  401: 'Identifiants incorrects ou session expirée. Veuillez vous reconnecter.',
  403: 'Vous n’avez pas les autorisations nécessaires pour effectuer cette action.',
  404: 'L’élément demandé est introuvable ou n’existe plus.',
  409: 'Cette information est déjà utilisée ou entre en conflit avec un élément existant.',
  413: 'Le fichier envoyé est trop volumineux. Veuillez réduire sa taille.',
  422: 'Les données envoyées ne respectent pas le format attendu.',
  429: 'Trop de tentatives effectuées. Veuillez patienter un moment avant de réessayer.',
};

const getMessageForStatus = (status?: number): string | undefined => {
  if (!status) return undefined;
  if (STATUS_MESSAGES[status]) return STATUS_MESSAGES[status];
  if (status >= 500) {
    return 'Le service rencontre un problème temporaire. Veuillez réessayer plus tard.';
  }
  return undefined;
};

/**
 * Nettoie un message brut pour éviter d'afficher des détails techniques anglais à l'utilisateur.
 */
export const sanitizeUserMessage = (
  rawMessage?: string | null,
  fallback: string = DEFAULT_ERROR_MESSAGE
): string => {
  const trimmed = rawMessage?.trim();
  if (!trimmed) return fallback;

  for (const entry of TECHNICAL_PATTERNS) {
    const match = trimmed.match(entry.pattern);
    if (match) {
      if (entry.message) return entry.message;
      const statusCode = Number(match[1]);
      return getMessageForStatus(statusCode) || fallback;
    }
  }

  return trimmed;
};

/**
 * Extrait un message d'erreur lisible en français à partir d'une erreur API, Axios ou JS.
 */
export const getFriendlyErrorMessage = (
  err: unknown,
  fallback: string = DEFAULT_ERROR_MESSAGE
): string => {
  if (typeof err === 'string') {
    return sanitizeUserMessage(err, fallback);
  }

  if (!err || typeof err !== 'object') {
    return fallback;
  }

  const httpErr = err as HttpLikeError;
  const serverMessage =
    httpErr.response?.data?.error?.message || httpErr.response?.data?.message;

  if (serverMessage && typeof serverMessage === 'string') {
    return sanitizeUserMessage(serverMessage, fallback);
  }

  if (httpErr.code === 'ECONNABORTED') {
    return 'Le serveur met un peu plus de temps que prévu à répondre. Veuillez réessayer dans quelques secondes.';
  }

  if (httpErr.code === 'ERR_NETWORK') {
    return 'Connexion au serveur impossible. Vérifiez votre connexion Internet et réessayez.';
  }

  const statusMessage = getMessageForStatus(httpErr.response?.status);
  if (statusMessage) {
    return statusMessage;
  }

  return sanitizeUserMessage(httpErr.message, fallback);
};
