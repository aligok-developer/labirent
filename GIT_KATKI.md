# GitHub katkı kimliği ve yorumlar

Kod bu projede `aligok-developer` hesabının talimatlarıyla, birden fazla yapay zekâ ajanı kullanılarak geliştiriliyor. Ajanın kodu üretmesi, GitHub'ın commit'i otomatik olarak bu hesaba bağlamasını sağlamaz: GitHub commit'in yazar e-postasına bakar. Ajanlar commit oluşturmadan önce `.agent/rules/github-contribution.md` içindeki kimliği kullanmalı ve etkin kimliği doğrulamalıdır.

Bu kural GitHub yorumlarını kısıtlamaz veya engellemez. Yorumlar, issue/PR gibi etkinlikler ve commit'ler GitHub'da farklı şekilde ilişkilendirilir. Yorum yazılırken GitHub'da `aligok-developer` hesabının yetkili oturumu kullanılmalı; yorumun başarıyla gönderildiği doğrulanmadan gönderildiği söylenmemelidir.

Geçmiş commit'lerde yanlış e-posta varsa bu talimat eski commit'leri geriye dönük değiştirmez. Tarihçeyi düzeltmek commit SHA'larını değiştirip `main`e force-push gerektirebilir; kullanıcı açıkça istemeden ajanlar geçmişi yeniden yazmamalı veya force-push yapmamalıdır.
