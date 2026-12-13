# Git katkı kimliği

GitHub katkı grafiğinin commit'leri hesaba katması için commit yazarı e-postasının GitHub hesabında doğrulanmış olması gerekir. Push işleminin başarılı olması tek başına yeterli değildir. Bu depoda yakın tarihli commit'ler `devhub@local` ile oluşturulmuş; bu adres GitHub hesabına bağlı olmadığı için yazar eşleşmemiştir.

## Her yeni çalışma ortamında

Git ayarları çoğu ajan çalışma alanında depo klonuna özeldir ve yeni klonda kaybolabilir. `GITHUB_COMMIT_EMAIL` değerini ajanın kalıcı ortam değişkenlerinde, GitHub hesabında doğrulanmış e-posta adresiyle tanımla. E-posta adresini depodaki dosyalara ekleme.

Depo kökünde, commit oluşturmadan önce çalıştır:

```bash
sh tools/git_katilim_kur.sh
```

Komut başarısız olursa commit oluşturma. Ortam değişkeni tanımlı değilse bu terminal oturumu için şöyle ayarlanabilir:

```bash
GITHUB_COMMIT_EMAIL='GitHub-da-dogrulanmis-adresin' sh tools/git_katilim_kur.sh
```

Kurulum, depo için bir `pre-commit` denetimi de etkinleştirir. Git ortam değişkenleri (`GIT_AUTHOR_EMAIL` veya `GIT_COMMITTER_EMAIL`) yerel ayarları geçersiz kılabilir; etkin kimlik beklenen adresle eşleşmiyorsa kurulum ve commit durur. Ajan ortamındaki bu değişkenleri kaldır veya doğrulanmış e-postanla eşleştir; denetimi atlama.

Kurulum sonrasında kimliği kontrol et:

```bash
git var GIT_AUTHOR_IDENT
git var GIT_COMMITTER_IDENT
```

Çıktıda `devhub@local` değil, GitHub hesabında doğrulanmış e-posta görünmelidir. Commit'leri de göndermeden önce `git log -1 --format='%an <%ae>'` ile kontrol et.

## Geçmiş commit'leri düzeltme

Geçmiş commit'in yazarı değiştirilemez; yeni bir `git config` ayarı eski commit'leri güncellemez. Eski commit'leri katkı grafiğine bağlamak için ilgili commit'lerin yazar e-postasını değiştirmek ve yeniden push etmek gerekir. Bu işlem commit SHA'larını değiştirir, imzaları geçersiz kılar ve açık PR'ları/diğer klonları etkileyebilir. Ekipteki diğer kişilerle koordine etmeden yapma.

Önce yedek bir klonda, hangi commit'lerin etkilendiğini denetle:

```bash
git log --all --format='%h %ad %an <%ae>' --date=short | grep -F 'devhub@local'
```

Sadece `devhub@local` adresine ait eski yazar/committer e-postalarını eşlemek için `git-filter-repo` aracını yeni ve tam geçmişli bir klonda kullan. Aşağıdaki örnekte yer tutucuyu GitHub'da doğruladığın adresle değiştir:

```bash
git clone https://github.com/aligok-developer/labirent.git labirent-kimlik-duzeltme
cd labirent-kimlik-duzeltme
OLD_MAIN=$(git ls-remote origin refs/heads/main | cut -f1)
git filter-repo --email-callback 'return b"GitHub-da-dogrulanmis-adresin" if email == b"devhub@local" else email'
git remote add origin https://github.com/aligok-developer/labirent.git
git push --force-with-lease=refs/heads/main:$OLD_MAIN origin main:refs/heads/main
```

Push'tan önce `git log --all --format='%h %an <%ae>' | grep -F 'devhub@local'` ile sonucu denetle. Force push, GitHub'daki `main` geçmişini değiştirir; komutu yalnızca bu etkiyi kabul ediyor ve ekip arkadaşlarınla koordine olduysan çalıştır. Push sırasında yeni bir commit gelirse lease push'ı reddeder; yeniden denetlemeden zorlamayı kullanma.

GitHub yorumları commit e-postasından ayrı hesaba bağlıdır; commit geçmişini değiştirmek daha önce başka hesapla yazılmış yorumların sahibini değiştirmez. Katkı grafiğinin güncellenmesi de biraz zaman alabilir.
