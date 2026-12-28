# Windows पर इंस्टॉल करने की हिंदी गाइड

## ज़रूरी बातें
- Windows 10 या Windows 11 कंप्यूटर रखें।
- इंटरनेट केवल पहली बार GitHub से installer लेने या source से build करने के लिए चाहिए। ऐप चलाने के लिए इंटरनेट आवश्यक नहीं है।

## Installer बनाना / डाउनलोड करना
1. GitHub repository खोलें और **Actions** टैब में जाएँ।
2. **Build Windows Installer** workflow चुनें और **Run workflow** दबाएँ (या release tag push करें)।
3. सफल workflow के नीचे **Artifacts** से `Barti-Infratech-Windows-Installer` डाउनलोड करें।
4. ZIP खोलें और `Barti-Infratech-Setup-1.0.0.exe` चलाएँ।
5. Windows की अनुमति स्क्रीन आए तो publisher की जाँच करें। यह installer अभी code-signed नहीं है; केवल अपने भरोसेमंद build से प्राप्त installer चलाएँ।
6. Install location चुनें और installation पूरी करें।

## पहली बार Login
- Login ID: `user1` — Password: `ChangeMe@123`
- Login ID: `user2` — Password: `ChangeMe@123`

दोनों user एक ही कंप्यूटर के एक ही company data पर काम करते हैं। पहली बार login के बाद दोनों खातों का password बदलें।

## Company जानकारी सेट करें
**Company Settings** में कंपनी का सही पता, फोन, ईमेल, GSTIN, राज्य, राज्य कोड और invoice prefix भरें। GST invoice बनाने से पहले कंपनी का राज्य सही भरना ज़रूरी है, क्योंकि उसी से CGST/SGST या IGST का चयन होता है। ग्राहक के रिकॉर्ड में भी सही राज्य भरें।

## Backup
**Backup & Restore → Create backup** से SQLite backup फ़ाइल सुरक्षित जगह रखें। Restore करने पर मौजूदा database बदल जाता है; restore से पहले वर्तमान data का backup अवश्य लें।

## ध्यान दें
यह version offline/local है। अलग-अलग PCs के बीच data अपने आप sync नहीं होता। Central online backend जोड़ने के लिए `BACKEND-INTEGRATION.md` देखें। GST रिपोर्ट उपलब्ध है, लेकिन GST return अपने आप file नहीं होती।
