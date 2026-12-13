#!/bin/sh
set -eu

if ! git rev-parse --show-toplevel >/dev/null 2>&1; then
    echo "Hata: Bu komutu Git deposunun içinde çalıştır." >&2
    exit 1
fi

if [ -z "${GITHUB_COMMIT_EMAIL:-}" ]; then
    echo "Hata: GITHUB_COMMIT_EMAIL, GitHub'da doğrulanmış e-posta adresinle tanımlı olmalı." >&2
    exit 1
fi

git config --local user.name "aligok-developer"
git config --local user.email "$GITHUB_COMMIT_EMAIL"
git config --local labirent.commitEmail "$GITHUB_COMMIT_EMAIL"
git config --local core.hooksPath .githooks

author=$(git var GIT_AUTHOR_IDENT)
committer=$(git var GIT_COMMITTER_IDENT)

echo "Git yazarı: $author"
echo "Git committer: $committer"

case "$author" in
    *"<$GITHUB_COMMIT_EMAIL>"*) ;;
    *)
        echo "Hata: Etkin yazar e-postası beklenen adresle eşleşmiyor. GIT_AUTHOR_EMAIL gibi ortam değişkenlerini kontrol et." >&2
        exit 1
        ;;
esac

case "$committer" in
    *"<$GITHUB_COMMIT_EMAIL>"*) ;;
    *)
        echo "Hata: Etkin committer e-postası beklenen adresle eşleşmiyor. GIT_COMMITTER_EMAIL gibi ortam değişkenlerini kontrol et." >&2
        exit 1
        ;;
esac
