# Shop — Setup Instructions

A Maven / Spring Boot application (main class: `lab.ShopApplication`).
Please set it up and verify it runs before the session.

## Prerequisites

- JDK 17 or above
- Maven 3.8 or above (or use the Maven bundled with your IDE)
- An IDE of your choice: Eclipse, IntelliJ IDEA, or VS Code

## Import into your IDE

- **Eclipse:** File → Import → Maven → Existing Maven Projects → select this
  folder (the one containing `pom.xml`) → Finish. Wait for dependencies to
  download. Confirm the project JRE is JDK 17+ under
  Window → Preferences → Java → Installed JREs.
- **IntelliJ IDEA:** File → Open → select `pom.xml` → Open as Project.
  Confirm the Project SDK is JDK 17+ under File → Project Structure.
- **VS Code:** install the Extension Pack for Java, then File → Open Folder
  and select this folder. Confirm the Java runtime is JDK 17+.

If the IDE reports "Could not find or load main class
lab.ShopApplication", the project was not imported as a Maven project or
dependencies have not finished downloading. Re-import as above, check the
Problems/Errors view, then clean and rebuild.
