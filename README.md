# DeployDesk for Mac

Manage Linux servers over SSH, ship versioned builds, and investigate database performance from one macOS workspace.

[Explore the website](https://geo-rahul.github.io/deploydesk/) · [Visual install guide](https://geo-rahul.github.io/deploydesk/install.html) · [Download the Mac preview](https://github.com/geo-rahul/deploydesk/releases/tag/v0.45.1) · [All releases](https://github.com/geo-rahul/deploydesk/releases)

![DeployDesk server overview with sample data](images/overview.png)

## Android and iPhone

[Explore DeployDesk Mobile](https://geo-rahul.github.io/deploydesk/mobile.html) for availability, local pairing, SSH access, privacy and update instructions. The [Android beta](https://github.com/geo-rahul/deploydesk/releases/tag/android-beta-v0.1.1-6) can connect directly to a test server or pair with [DeployDesk 0.45.1 for Mac](https://github.com/geo-rahul/deploydesk/releases/tag/v0.45.1). Enable Link in Settings → Linked Devices and approve only test profiles. For an existing pairing, update both apps in place. Keep DeployDesk running on the awake Mac and tap Sync now on the phone over trusted Wi-Fi. iPhone distribution is pending. The Mac DMG and GitHub source archives cannot install a mobile app.

## Install the preview

**Seeing “DeployDesk” Not Opened?** [View the illustrated macOS warning guide](https://geo-rahul.github.io/deploydesk/install.html#warning). You can [check your DMG locally in the browser](https://geo-rahul.github.io/deploydesk/install.html#verify) without uploading it.

**0.45.1 (68) · Apple silicon · macOS 13 Ventura or newer.** This test build has an ad hoc signature. It lacks Apple Developer ID signing and notarization, so macOS may block it. Use a test machine and non-production accounts. Follow [Apple’s app security guidance](https://support.apple.com/en-us/102445) and keep system security protections enabled. If your Mac requires a notarized app, wait for a signed release.

1. Download [DeployDesk-0.45.1-arm64.dmg](https://github.com/geo-rahul/deploydesk/releases/download/v0.45.1/DeployDesk-0.45.1-arm64.dmg) from this repository. Ignore the automatically generated source archives, which contain the website.
2. Run `shasum -a 256 ~/Downloads/DeployDesk-0.45.1-arm64.dmg` in Terminal and compare the result with [SHA256SUMS](https://github.com/geo-rahul/deploydesk/releases/download/v0.45.1/SHA256SUMS). Stop if they differ. Checksums help detect corrupt downloads and do not verify the publisher.
3. Open the disk image, drag DeployDesk to Applications and eject the disk. Launch from Applications.
4. Start with **This Mac → Deployments → Deploy sample** to preview a static site locally. To add a Linux test server, click **+** in the toolbar and check its SSH fingerprint against a trusted source before connecting.

## What you can do

- **Observe** CPU, memory, disk, network activity and processes. Use Command Center to compare hosts, configure alerts, monitor HTTP endpoints and read systemd service logs.
- **Connect** with your SSH agent, key or password. Split terminals, save workspaces, reuse commands, attach tmux sessions and set up local, remote and SOCKS5 tunnels.
- **Manage files** in two SFTP panes, queue transfers and review permissions.
- **Ship builds** with local previews, release verification, Git branch deployments, health checks and rollback. Optional hosting and TLS configuration need explicit server setup and appropriate privileges. Rolling back files does not reverse a database migration.
- **Investigate databases** with object explorers, saved SQL, relationship diagrams, performance history, locks, plan comparisons, release impact and reviewed changes. Tools vary by engine and permissions.

## Optional Database Studio setup

For features that request Studio drivers, install Python 3.11+ with venv and pip. Download [install_studio_drivers.sh](https://github.com/geo-rahul/deploydesk/releases/download/v0.45.1/install_studio_drivers.sh), verify its SHA-256 against the release checksums and review the script before running it. In Terminal, run `bash ~/Downloads/install_studio_drivers.sh` as your regular user. The script downloads third-party packages with pip into `~/Library/Application Support/DeployDesk/StudioDrivers-v1`. Reopen the connection after setup. Backup and recovery tools may also require the database vendor’s utilities.

PostgreSQL, MySQL, MariaDB and SQLite offer SQL workspaces. SQL Server, Oracle, Redis, MongoDB, ClickHouse and Elasticsearch have focused browsers and engine-specific operations. Choose **Connection capabilities** to see available actions.

## Updates and privacy

**On 0.45.0, 0.44.2 or 0.44.1 build 65?** Look for the 0.45.1 notice in DeployDesk or choose Settings → Software Updates → Check now. Finish your work, back up your data, quit and replace only the app. Keep your existing Application Support folder, SSH keys and Keychain items.

**Upgrading from 0.44.0, earlier versions or 0.44.1 build 64?** Download 0.45.1 manually once. Save your work, finish active operations, back up your data, quit DeployDesk and replace only the app in Applications. Keep your Application Support folder and Keychain entries. Test upgrades with non-production data.

Starting in 0.44.1 build 65, DeployDesk checks GitHub for new releases and previews at launch and every six hours while open. Open **Settings → Software Updates** to disable automatic checks, check now or opt into macOS notifications. New releases appear in the app with release notes, a 24-hour reminder and a skip option. Manual checks can show skipped versions.

Choosing **Download .dmg** in DeployDesk checks for active work and backs up local settings before opening the download in your browser. This backup excludes private keys, database files and snapshots. Keep your own full backup. Verify the DMG, quit and replace only the app. Installation is manual.

The Mac app and this site have no usage analytics. See the mobile page for scanner diagnostics. GitHub hosts the pages and publishes aggregate asset download counts. DeployDesk connects to the hosts and endpoints you configure. Update checks request public release metadata from GitHub without credentials, workspace details or installation IDs. This repository contains the website and public downloads. Application development happens separately.

[Report an issue](https://github.com/geo-rahul/deploydesk/issues) with the macOS version, build number and steps to reproduce. Issues are public. Remove credentials, server addresses, database contents and other sensitive details.
