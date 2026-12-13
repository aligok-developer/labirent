# GitHub katkı ve yorum yönergesi

- Bu projedeki kod geliştirme talimatları `aligok-developer` hesabının sahibinden gelir; kodu bir ajan yazmış olsa da commit'ler bu hesabın doğrulanmış GitHub e-postasıyla ilişkilendirilmelidir.
- Commit oluşturmadan önce depo kimliğini ayarla:

  ```bash
  git config --local user.name "aligok-developer"
  git config --local user.email "176768828+aligok-developer@users.noreply.github.com"
  ```

- Commit'ten önce `git var GIT_AUTHOR_IDENT` ve `git var GIT_COMMITTER_IDENT` çalıştır. Çıktıda `devhub@local` varsa `GIT_AUTHOR_EMAIL` veya `GIT_COMMITTER_EMAIL` gibi ortam değişkenleri Git ayarlarını eziyor olabilir; etkin kimliği düzelt ve tekrar doğrula. Yanlış e-postayla commit oluşturma.
- Bu kimlik ayarı Git yorumlarını engellemez veya değiştirmez. Issue/PR yorumları yalnızca `aligok-developer` hesabının yetkili GitHub oturumuyla istenmişse gönderilmelidir; kullanıcının adına yorum yazma yetkin yoksa yorum gönderdiğini iddia etme.
- Yorum yazmak, tek başına profil katkı takviminde yeşil kutu oluşturmayabilir. Katkı takvimi commit, PR, issue ve discussion gibi GitHub'ın saydığı etkinlikleri gösterir.
- Kullanıcı açıkça istemedikçe commit geçmişini yeniden yazma, force-push yapma veya mevcut yorumları silme/değiştirme.
