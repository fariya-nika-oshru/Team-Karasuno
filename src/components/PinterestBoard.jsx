import React, { useState } from 'react';

const PinterestBoard = ({ vibe }) => {
    // 40 Curated modern aesthetic images for each vibe
    const vibeImages = {
        "Chill": [
            { url: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1545239351-ef35f43d514b", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2", h: "aspect-[3/2]" },
            { url: "https://images.unsplash.com/photo-1470432581262-e7880e8fe79a", h: "aspect-[4/5]" },
            { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28", h: "aspect-[4/3]" },
            { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1433086566086-6ca06362540b", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518467166778-b8c6b252b19a", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1511497584788-c760427bf216", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1501854140801-50d01698950b", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1482933220748-ff9a202c4996", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1502759683299-cdcd6974244f", h: "aspect-video" }
        ],
        "City Vibe": [
            { url: "https://images.unsplash.com/photo-1514565131-fce0801e5785", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1534050359320-02900022671e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1476385822777-67d2024741e9", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1526304640581-d334cdbdfbb5", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745", h: "aspect-[4/3]" },
            { url: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1493397212122-2b85def82820", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1490644659564-88aa13c19e78", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1503387762-592dea58ef23", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1496568811577-4d620ca94477", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1490131784822-b56a45664a9a", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1471623432079-fd975aacba55", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1515542641795-85ed3b397507", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1512351737330-ddca82424b64", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1514565131-fce0801e5785", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1492576761276-0c67b909988a", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1520106212299-d99c443e4568", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1444723121867-7a241cacace9", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1449156059431-789c137faf3c", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1522083165195-3424ed129620", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1514565131-fce0801e5785", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1481133379051-93f5450849ed", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1512412448349-f55979822a16", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1515542641795-85ed3b397507", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1492666673288-3c4b4576ad9a", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1506158669146-619067262a00", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1483058712412-4245e9b90334", h: "aspect-video" }
        ],
        "Motivating": [
            { url: "/images/motivation.jpg", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1434244030733-5943bb97061b", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1542744094-24638eff58bb", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1552674605-46f5e83dc918", h: "aspect-[3/2]" },
            { url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1521833962444-14744cf2ff44", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1502904550040-75345970634f", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1520333789090-1afc82db536a", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1552581234-26160f608093", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1552664730-d307ca884978", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1594882645126-14020914d58d", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1541534741688-6078c64b52d2", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1517404215738-15263e9f9178", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1516245834210-c4c142787335", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1526948531399-320e7e40f0ca", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1552581234-26160f608093", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1552664730-d307ca884978", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1542744094-24638eff58bb", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c", h: "aspect-video" }
        ],
        "Cozy and Calm": [
            { url: "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1544145945-f904253d0c71", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1481833761820-0509d3217039", h: "aspect-[4/5]" },
            { url: "https://images.unsplash.com/photo-1493925410384-84f842e616fb", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1490818387583-1baba5e638af", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518182170546-0766be6f5a56", h: "aspect-[4/3]" },
            { url: "https://images.unsplash.com/photo-1511224494411-cd0288ee861e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1514320298372-73063632c4ee", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1510076857177-7470076d3100", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1512484776495-a09d92e87c3b", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1473111581979-1b7477f8ec16", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1508672019048-805c876b67e2", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1519046904884-53103b34b206", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1506157786151-b8491531f063", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1502657877623-f66bf489d236", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1500622210212-9749e61fa829", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1510076857177-7470076d3100", h: "aspect-video" }
        ],
        "Wondering": [
            { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1534447677768-be436bb09401", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1484589065579-248adc022646", h: "aspect-[4/5]" },
            { url: "https://images.unsplash.com/photo-1464802686167-b939a6910659", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1475271721472-a193614053ce", h: "aspect-[3/2]" },
            { url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1506318170845-831c1796c05c", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1496715044133-464f243056c3", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1505506819641-4ad45cd8003e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1504333638930-c8787321eba0", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1473111581979-1b7477f8ec16", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1483058712412-4245e9b90334", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1434494878569-7776b33c628e", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1433832597026-6ebb88398fb3", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518709766631-a6a7f45943ce", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1520034475321-cbe63696469a", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1528127269322-539801943592", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6", h: "aspect-[3/4]" },
            { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05", h: "aspect-video" },
            { url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86", h: "aspect-square" },
            { url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa", h: "aspect-[2/3]" },
            { url: "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e", h: "aspect-video" }
        ]
    };

    const items = vibeImages[vibe] || [];

    return (
        <div className="w-full pb-12 animate-in fade-in zoom-in duration-1000">
            <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4 px-2">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className={`break-inside-avoid relative group rounded-[32px] overflow-hidden bg-[#1a1a1a] border border-white/5 hover:border-white/20 transition-all duration-500 shadow-xl ${item.h}`}
                        style={{ animationDelay: `${index * 0.03}s` }}
                    >
                        <img
                            src={`${item.url}${item.url.startsWith('https') ? '?q=80&w=800&auto=format&fit=crop' : ''}`}
                            alt={`Board item ${index}`}
                            className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                            loading="lazy"
                        />

                        {/* Pinterest Style Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex flex-col justify-between p-4 cursor-zoom-in">
                            <div className="flex justify-end opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                <button className="bg-[#E60023] hover:bg-[#ad001a] text-white font-bold py-2 px-5 rounded-full shadow-lg border-none text-sm transition-colors">
                                    Save
                                </button>
                            </div>

                            <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                <div className="flex gap-2">
                                    <button className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                                    </button>
                                    <button className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PinterestBoard;
