# NextIoT

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

Sensoren, Messwerte, Kalibrierung und Gerätestatus.

Planung und Repository-Gerüst; keine laufende Implementierung verifiziert.

[Repository](https://github.com/human-centered-computing/nextiot) · Analyse nicht verifiziert · [Landwirtschaft](../README.de.md)

## Zweck
Wiederverwendbare Geräte-, Gateway- und Sensorinfrastruktur für Hochschulen, Landwirtschaft und weitere intelligente Umgebungen.

## Teilbereiche und Umfang
Geräteregister, Gateways, Zeitreihen, Verbindungszustand, Kalibrierung, Einheiten und Datenqualität, Kamera-Metadaten, genehmigte Regeln und sichere Stellbefehle.

## Diskussions- und Forschungsfragen
- Wie vermindern offene Protokolle Herstellerabhängigkeit und unterstützen unterbrochene ländliche Verbindungen?
- Wie unterscheiden wir reale Änderungen von Messdrift, Ausfall, fehlenden und doppelten Daten?
- Wie verbinden sich lokale Sicherheitsverriegelung, Freigabe, Audit und Offline-Betrieb mit Automatisierung?

## Grenzen und Verantwortlichkeiten
NextIoT besitzt Geräteidentität und Rohmessungen; NextIntegration externe Adapter, NextMonitor Dienstzustand, NextData den erlaubten Datenkatalog. Fachmodule interpretieren Daten, NextVision Bilder. Keine unbeschränkten KI-Stellbefehle.

## Vorgeschlagener erster Meilenstein
Zwei simulierte Geräte in getrennten Hochschul- und Betriebskonten; Temperatur, Bodenfeuchte, Wechselrichter und Ausfälle; Qualitätsanzeige und ein simulierter NextNotify-Alarm. Keine physischen Befehle.

## Vorgeschlagene Wirkungs- und Akzeptanzkriterien
Vorschlag: jeden unberechtigten Mandantenzugriff und falsche Einheiten ablehnen, 100 % der simulierten Ausfälle erkennen, 30 Minuten Offline-Replay ohne doppelte IDs; p50/p95-Latenz, Vollständigkeit, Wartungsaufwand und Aufgabendauer gegenüber manuellen Aufzeichnungen messen.

## Entwurfsabhängigkeiten (keine Laufzeitintegration)
[NextIntegration](https://github.com/human-centered-computing/nextintegration) · [NextData](https://github.com/human-centered-computing/nextdata) · [NextRole](https://github.com/human-centered-computing/nextrole) · [NextConfig](https://github.com/human-centered-computing/nextconfig) · [NextFlow](https://github.com/human-centered-computing/nextflow) · [NextNotify](https://github.com/human-centered-computing/nextnotify) · [NextMonitor](https://github.com/human-centered-computing/nextmonitor) · [NextLog](https://github.com/human-centered-computing/nextlog)

**Erwartete Nutzer-Module:** [NextEnergy](https://github.com/human-centered-computing/nextenergy) · [NextVision](https://github.com/human-centered-computing/nextvision) · [NextWater](https://github.com/human-centered-computing/nextwater) · [NextAgro](https://github.com/human-centered-computing/nextagro) · [NextGeo](https://github.com/human-centered-computing/nextgeo)

## Verwandte Arbeiten und Quellen
- Eigenständiges Produkt-Repository: [NextIoT](https://github.com/human-centered-computing/nextiot)

Kanonische main-Links werden nach Prüfung und Zusammenführung der koordinierten Dokumentations-PRs verfügbar.

**Quellen (geprüft 2026-12-06; Kandidaten, keine freigegebenen Versionen):**
- [OASIS MQTT 5.0](https://www.oasis-open.org/standard/mqtt-v5-0-os/)
- [Eclipse Mosquitto](https://mosquitto.org/)
- [OGC SensorThings API](https://www.ogc.org/standards/sensorthings/)

Verantwortliche Person und unabhängige Prüfung vor Umsetzung benennen. KI-unterstützt erstellt; Fragen und Ziele sind Vorschläge, keine Ergebnisse.

HCC-Standardsoftwarelizenz: AGPL-3.0. Modelle, Datensätze und importierte Inhalte können eigene Genehmigungen/Lizenzen erfordern. Kein Drittcode oder -daten kopiert.
