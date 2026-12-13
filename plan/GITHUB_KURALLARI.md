# GitHub kimlik ve işlem kuralları

Bu projenin sahibi ve tek geliştiricisi `aligok-developer` hesabıdır. Ajanlar yalnızca bu dosyadaki kurallara uygun olarak GitHub işlemi yapmalıdır.

## Commit kimliği

- Commit yazarı ve committer kimliği `aligok-developer` olmalıdır.
- Her yeni/izole depo çalışma alanında, commit oluşturmadan önce yerel Git kimliğini ayarla:

  ```bash
  git config --local user.name "aligok-developer"
  git config --local user.email "176768828+aligok-developer@users.noreply.github.com"
  ```

- Commit öncesi `git var GIT_AUTHOR_IDENT` ve `git var GIT_COMMITTER_IDENT` ile etkin kimliği doğrula. Her ikisi de yukarıdaki hesap/e-posta ile eşleşmelidir.
- `GIT_AUTHOR_EMAIL` veya `GIT_COMMITTER_EMAIL` gibi ortam değişkenleri Git ayarlarını geçersiz kılabilir. Etkin kimlik farklıysa commit oluşturma; ajan ortamındaki çakışmayı giderip tekrar doğrula. `devhub@local`, `dev@localhost` veya başka bir ajanın e-postasıyla commit etme.
- Ajanın ürettiği kod, başka bir GitHub kullanıcısının yazarlığı gibi gösterilmemelidir. Kullanıcı ayrıca istemedikçe başka yazar veya `Co-authored-by` kimliği ekleme.

## Push kimliği ve dallar

- Commit yazarlığı ile push yetkilendirmesi farklıdır. Push öncesi uzak adresin `aligok-developer/labirent` olduğunu ve kullanılabilen GitHub oturumunun `aligok-developer` hesabına ait olduğunu doğrula. `gh` kullanılabiliyorsa `gh api user --jq .login` sonucu `aligok-developer` olmalıdır.
- Hesap doğrulanamıyorsa veya push başka bir hesapla yapılacaksa push etme; kullanıcıya bildir.
- Kullanıcı istemedikçe yedek dalı, özellik dalı veya pull request oluşturma. Bu projede varsayılan çalışma dalı `main`dir.
- Kullanıcı açıkça istemedikçe force-push yapma veya commit geçmişini yeniden yazma.

## Yorumlar ve GitHub etkinlikleri

- Commit e-postası GitHub yorumlarının sahibini değiştirmez. Yorumlar yalnızca yetkili GitHub oturumunun hesabına yazılır.
- Yorum/issue/PR etkinliği yalnızca kullanıcı istediğinde oluştur; işlem başarılı olmadan oluşturulduğunu söyleme. Yetkili oturum `aligok-developer` değilse yorum gönderme.
- Yorumlar tek başına katkı takviminde yeşil kutu oluşturmayabilir; commit, PR, issue ve discussion katkıları farklı kurallarla sayılır.

## Güvenli değişiklik

- Kullanıcı istemedikçe mevcut yorumları silme/düzenleme, geçmişi değiştirme veya yedekleri silme.
- Git kimliği doğru değilse ya da GitHub yetkilendirmesi belirsizse işlemi durdur ve kullanıcıya sor. Yönergeyi atlayıp başka kimlikle devam etme.
