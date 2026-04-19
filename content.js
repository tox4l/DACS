const courseData = [
    {
        title: "Introduction to Security",
        blocks: [
            {
                header: "World of Computers & Technology Security",
                html: `
                    <p>Computers today are ubiquitous. We depend on them to perform several tasks in our daily life such as:</p>
                    <ul>
                        <li>Study and education.</li>
                        <li>Online shopping and Online Banking.</li>
                        <li>Play games.</li>
                        <li>Communicate with others (emails, chat, video conferences).</li>
                        <li>Monitor and operate IoT devices in smart homes.</li>
                    </ul>
                    <div class="callout warning">
                        <strong>Security Risks of Convenient Technology:</strong>
                        <p>Convenient usage of technology poses major security risks:</p>
                        <ul>
                            <li>Your money could be transferred/stolen if attackers could access your bank account.</li>
                            <li>You may face troubles if attackers could access your private information (e.g., personal photos, private emails/chats).</li>
                            <li>A company/institute could suffer damage to its reputation and lose millions of dollars if its database containing proprietary information was breached.</li>
                            <li>Large scale damages could also be caused, for example: Power off the electricity grid, or Cancel flights/ground the planes of an airline company.</li>
                        </ul>
                    </div>
                `
            },
            {
                header: "Defining Security",
                html: `
                    <p>The goal of security is to be free from danger (whether from natural disasters, attackers invading your networks, vandalism, loss, or misuse).</p>
                    <p>This goal is almost impossible to be fully achieved, but measures (steps) can be taken to protect our digital assets.</p>
                    <br>
                    <p><span class="highlight-term">Information security</span> is a term that describes the tasks of securing digital information, whether it is:</p>
                    <ul>
                        <li>Manipulated by a microprocessor (such as on a personal computer).</li>
                        <li>Preserved on a storage device (such as a hard drive or USB flash drive).</li>
                        <li>Transmitted over a network (such as a local area network or the Internet).</li>
                    </ul>
                `
            },
            {
                header: "The CIA Triad",
                html: `
                    <p>Information security is intended to protect information that provides value to people and enterprises.</p>
                    <p>There are three types of information protection (often called the <span class="highlight-term">CIA Triad</span>):</p>
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>1. Confidentiality</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>Confidentiality refers to protecting the data from those who are not authorized to view it. In other words, <strong>keeping data secret</strong>.</p>
                                <p>Your bank card PIN and your password to log in to your D2L account are considered confidential data and no one should know them. While organizations collect not sensitive data like names and telephone numbers, other collected data must be kept secret to safeguard an individual or organization (e.g., credit card number).</p>
                                <strong>How Confidentiality can be compromised:</strong>
                                <ul>
                                    <li>Losing a laptop which contains sensitive data (files).</li>
                                    <li>A person looking over your shoulder while you are entering a password (shoulder surfing).</li>
                                    <li>An attacker penetrating the system of an organization and accessing its database.</li>
                                </ul>
                                <strong>Countermeasures:</strong> Methods used to ensure confidentiality include data encryption, authentication, and access control.
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>2. Integrity</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Integrity, also called quality, is the <strong>accuracy, consistency, and trustworthiness of data during its entire life cycle</strong>.</p>
                                <p>It refers to the ability to prevent people from altering your data in an unauthorized or undesirable manner.</p>
                                <p><em>Example:</em> You request your bank to send 100 QAR to your mother, but an attacker modifies the request so that it becomes 10000 QAR to his own account.</p>
                                <strong>Countermeasures:</strong> To maintain integrity, you must prevent unauthorized access and have the ability to reverse unwanted changes. Operating systems assign different permissions (read, write, execute) to each file to prevent unauthorized changes. Other systems provide the ability to roll back or revert to an earlier version.
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>3. Availability</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Availability refers to the <strong>ability to access data whenever needed</strong>.</p>
                                <strong>How Availability is lost:</strong>
                                <ul>
                                    <li>Power failure.</li>
                                    <li>Malfunction of an operating system, application, or the network.</li>
                                    <li>Denial of service attack (DOS) on a system; an attacker sends a larger number of fake requests to slow or shut down a server preventing it from responding to other legit requests.</li>
                                </ul>
                                <strong>Countermeasures:</strong> Methods used to ensure availability include system redundancy, system backups, equipment maintenance, and plans in place to recover quickly from unforeseen disasters.
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "States of Data",
                html: `
                    <p>Data must be protected in all its states. Data has three possible states:</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Data State</th>
                                    <th>Description & Examples</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><span class="highlight-term">Data at Rest</span></td>
                                    <td>Data in storage. Means that a type of storage device retains the data when no user or process is using it. Examples include Direct-attached storage (DAS) like hard drives/USBs, Redundant array of independent disks (RAID), Network attached storage (NAS), and Storage area network (SAN).</td>
                                </tr>
                                <tr>
                                    <td><span class="highlight-term">Data in Transit</span></td>
                                    <td>Data in motion. Refers to data being sent from one device to another, mostly over a wired or a wireless network. Examples: Data collected and submitted via a web form, a file/email/text message, or data collected from sensors and sent for processing.</td>
                                </tr>
                                <tr>
                                    <td><span class="highlight-term">Data in Process</span></td>
                                    <td>Data in use. Refers to data being currently used and processed by a user or a process. Examples: A file being edited by a user, or information collected from a user and currently processed by a web server.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Cybersecurity Countermeasures",
                html: `
                    <p>Cybersecurity countermeasures define the types of actions used to protect the cyber world. There are several countermeasures that can be used to provide security, categorized into three groups:</p>
                    <ol>
                        <li><strong>Technologies:</strong>
                            <ul>
                                <li>Software technologies such as antivirus, antimalware.</li>
                                <li>Hardware technologies such as firewalls, intrusion detection systems (IDS), intrusion prevention systems (IPS).</li>
                                <li>Network technologies such as virtual private networking (VPN), Network access control (NAC), Wireless access point security.</li>
                                <li>Cloud based technologies.</li>
                            </ul>
                        </li>
                        <li><strong>Policies and Procedures:</strong>
                            <ul>
                                <li><strong>Security Policy:</strong> A set of security objectives that includes rules of behavior for users and processes.</li>
                                <li><strong>Standards:</strong> Help an IT staff maintain consistency in operating the network.</li>
                                <li><strong>Guidelines:</strong> A list of suggestions on how to do things more efficiently and securely.</li>
                                <li><strong>Procedure Documents:</strong> Include implementation details that usually contain step-by-step instructions and graphics (e.g., operation and configuration manuals).</li>
                            </ul>
                        </li>
                        <li><strong>Human Training and Education:</strong>
                            <p>Humans play a very important role in securing systems. An employee/user may not be purposefully malicious but just unaware of what the proper procedures are. Formal training programs include:</p>
                            <ul>
                                <li>Make security awareness training a part of the employee’s onboarding process.</li>
                                <li>Tie security awareness to job requirements or performance evaluations.</li>
                                <li>Conduct in-person training sessions and complete online courses.</li>
                            </ul>
                            <p><em>Security awareness should be an ongoing process since new threats and techniques are always on the horizon.</em></p>
                        </li>
                    </ol>
                    <div class="callout info">
                        <strong>The Cybersecurity Cube:</strong>
                        <p>Protection is achieved through a process that combines three entities: The CIA triad, The states of data, and Security countermeasures.</p>
                        <p><em>Thus, information security is ensuring the confidentiality, integrity, and availability of information by using countermeasures to protect data in all its states.</em></p>
                    </div>
                `
            },
            {
                header: "Security Tradeoffs",
                html: `
                    <p>Security is never 100% perfect. The only secure system is one that's isolated and shut down, but such a system is neither usable, nor productive.</p>
                    <p>Security is always a trade-off between competing interests: <strong>especially security vs. convenience, usability, performance, and cost.</strong></p>
                    <div class="callout warning">
                        <strong>Risk / Investment Analysis:</strong>
                        <p>Often, security needs to be good enough under limited conditions. If the cost of security is significantly higher than the resulting harm, it is more cost-effective to just fix any resulting damage. (e.g., Would you build a castle and hire armed guards to save your mom's cake recipe?)</p>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "Which component of the CIA triad ensures that information is accurate and unaltered?",
                options: [
                    "Confidentiality",
                    "Integrity",
                    "Availability",
                    "Authentication"
                ],
                answer: 1,
                explanation: "Integrity ensures data remains accurate and hasn't been improperly modified, such as an attacker changing the amount on a bank transfer."
            },
            {
                question: "An organization's trade-off between high security and user convenience illustrates the balance between security and ____.",
                options: [
                    "Risk",
                    "Convenience/Usability",
                    "Cost",
                    "Performance"
                ],
                answer: 1,
                explanation: "Adding security controls usually adds friction, therefore reducing the convenience and usability of the system."
            },
            {
                question: "Data being transmitted across a network cable is categorized as:",
                options: [
                    "Data at rest",
                    "Data in use",
                    "Data in transit",
                    "Data archived"
                ],
                answer: 2,
                explanation: "Data in transit (or in motion) refers to data actively being sent from one device to another over a network."
            },
            {
                question: "A student loses her smart phone which contains her private pictures. Since the phone is not locked, the person who finds it views the pictures. What pillar of the CIA triad was breached?",
                options: [
                    "Confidentiality",
                    "Integrity",
                    "Availability",
                    "Privacy"
                ],
                answer: 0,
                explanation: "Confidentiality was breached because someone unauthorized viewed restricted, secret data."
            },
            {
                question: "A student loses her USB drive which contains a set of files that are all password protected. What can be said about such incident?",
                options: [
                    "Confidentiality was compromised",
                    "Integrity was compromised",
                    "Availability was compromised",
                    "Useability was compromised"
                ],
                answer: 2,
                explanation: "The files are password protected, meaning Confidentiality might still hold, but she has lost access to them, thus Availability is compromised."
            }
        ]
    },
    {
        title: "Threat Actors, Attack Vectors, and Impacts",
        blocks: [
            {
                header: "Threat Actors & Categories of Cybercrime",
                html: `
                    <p>A <span class="highlight-term">threat actor (attacker)</span> is an individual or entity responsible for cyber incidents against the technology equipment of enterprises and users.</p>
                    <p>Cybercrime is often divided into three categories based on targets:</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Target Category</th>
                                    <th>Example Attack Motivation</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Individual Users</strong></td>
                                    <td>Stealing personal data (e.g., credit card numbers) to make profit.</td>
                                </tr>
                                <tr>
                                    <td><strong>Enterprises</strong></td>
                                    <td>Stealing research/design documents of a product and selling them to competitors.</td>
                                </tr>
                                <tr>
                                    <td><strong>Governments</strong></td>
                                    <td>Spying on governments to steal defense plans or publishing secret information to embarrass them.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="callout info">
                        <strong>The Hacker Spectrum:</strong>
                        <p>The term <em>hacker</em> is used to refer to a person with high computer skills. They are broadly classified into:</p>
                        <ul>
                            <li><strong>Black hat hackers:</strong> Violate computer security and cause damage for personal gain.</li>
                            <li><strong>White hat hackers:</strong> Take permission to probe an organization's system for weaknesses and report the findings.</li>
                            <li><strong>Gray hat hackers:</strong> Attempt to break into a system without permission (an illegal activity) and disclose the results to cause embarrassment and push for action, not for their own advantage.</li>
                        </ul>
                    </div>
                `
            },
            {
                header: "Distinct Threat Actor Profiles",
                html: `
                    <p>Today, threat actors are classified in more distinct categories based on skill level and motivation:</p>
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Script Kiddies</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>Individuals who want to perform attacks yet lack technical knowledge. They use freely available attack tools and scripts to carry them out.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Hacktivists</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Strongly motivated by ideology (for the sake of their principles or beliefs). They often want to make a political statement or push for a change.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Insiders</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Often a trusted employee, contractor, or business partner who may cause damage intentionally or accidentally.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Industrial Espionage & Criminal Syndicates</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Industrial espionage:</strong> Competitors launching attacks against their opponents.</p>
                                <p><strong>Criminal syndicates:</strong> Groups of hackers, developers, and other tech outlaws who collaborate to perform massive crimes such as heists, blackmail, cyber terrorism, etc.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>State Actors (APT)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Sponsored by states/governments for launching cyberattacks against their enemies.</p>
                                <ul>
                                    <li>Equipped with state-of-the-art technology.</li>
                                    <li>Involved in multiyear intrusion campaigns targeting highly sensitive economic, proprietary, or national security information.</li>
                                    <li>Associated with the deadliest attacks, called <span class="highlight-danger">Advanced Persistent Threats (APT)</span>.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Attack Vectors",
                html: `
                    <p>An <span class="highlight-term">attack vector</span> is a pathway used by a threat actor to penetrate a system.</p>
                    <ul>
                        <li><strong>Email:</strong> Trick the recipient to click a malicious link or open an attachment.</li>
                        <li><strong>Wireless:</strong> Data carried through airwaves can be easily intercepted in unsecured wireless networks.</li>
                        <li><strong>Removable media:</strong> USB drives can be infected with malware and intentionally given/left to users who pick them up.</li>
                        <li><strong>Direct access:</strong> Physical access to computers or network devices. Direct access makes it a lot easier to hack a device than remote access.</li>
                        <li><strong>Social media:</strong> Information posted may help the attacker determine the right time and method of attack (e.g., when an employee is on vacation).</li>
                        <li><strong>Supply chain:</strong> A network that moves a product from supplier to customer. With many businesses involved, an attack can strike the weakest link and propagate.</li>
                        <li><strong>Cloud:</strong> As enterprises move resources remotely, actors take advantage of cloud complexity to find weaknesses.</li>
                    </ul>
                `
            },
            {
                header: "Impacts of Attacks",
                html: `
                    <p>A successful attack always results in several negative impacts.</p>
                    <div class="callout warning">
                        <strong>Data Impacts (Data is the primary target):</strong>
                        <ul>
                            <li><strong>Data loss:</strong> Destroying data beyond recovery (e.g., erasing students' records).</li>
                            <li><strong>Data exfiltration:</strong> Stealing data to distribute it to other parties (e.g., stealing customer lists to sell).</li>
                            <li><strong>Data breach:</strong> Stealing data to disclose without authorization (e.g., dumping account info on the public internet).</li>
                            <li><strong>Identity theft:</strong> Taking Personally Identifiable Information (PII) to impersonate someone (e.g., getting an SSN to apply for credit).</li>
                        </ul>
                    </div>
                    <p><strong>Effects on the enterprise:</strong> Enterprises suffer from Availability loss (systems down), Reputation loss (customers lose trust), and Financial loss (paying for repairs, lost revenue).</p>
                `
            },
            {
                header: "Social Engineering",
                html: `
                    <p><span class="highlight-term">Social engineering</span> is a means of gathering data by relying on the weaknesses of individuals. Attackers rely on psychology to affect others mentally and emotionally by:</p>
                    <ul>
                        <li><strong>Exhibiting authority:</strong> "I'm the CEO calling."</li>
                        <li><strong>Intimidating:</strong> "Unblock this website, or I'll call the manager."</li>
                        <li><strong>Giving urgency:</strong> "I have to complete this transaction today."</li>
                        <li><strong>Showing trust:</strong> "I know you, and I'm depending on your good will."</li>
                    </ul>

                    <h4>1. Psychological Approaches</h4>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Technique</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Impersonation</strong></td>
                                    <td>Attacker pretends to be someone else (e.g., IT support).</td>
                                </tr>
                                <tr>
                                    <td><strong>Phishing</strong></td>
                                    <td>Broad email sent to trick the user into providing private info.</td>
                                </tr>
                                <tr>
                                    <td><strong>Spear Phishing</strong></td>
                                    <td>Phishing that targets specific, researched users.</td>
                                </tr>
                                <tr>
                                    <td><strong>Whaling</strong></td>
                                    <td>Phishing that targets wealthy individuals or top executives.</td>
                                </tr>
                                <tr>
                                    <td><strong>Vishing / Smishing</strong></td>
                                    <td>Phishing via Voice (phone call) / SMS (texting).</td>
                                </tr>
                                <tr>
                                    <td><strong>Watering hole</strong></td>
                                    <td>Attacker infects a specific, trusted website regularly visited by the target group to quietly compromise their machines.</td>
                                </tr>
                                <tr>
                                    <td><strong>Hoax / Spam</strong></td>
                                    <td>False virus warnings asking users to act / Unsolicited mass advertising.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h4>2. Physical Approaches</h4>
                    <ul>
                        <li><strong>Dumpster diving:</strong> Looking in trash to find information useful in an attack.</li>
                        <li><strong>Tailgating:</strong> Following an authorized employee into a secure building without scanning a badge.</li>
                        <li><strong>Shoulder surfing:</strong> Observing someone entering secret information (like an ATM PIN or login password).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: "A hacker motivated by political beliefs to deface a government website is best classified as a:",
                options: [
                    "Script kiddie",
                    "Hacktivist",
                    "Insider",
                    "State actor"
                ],
                answer: 1,
                explanation: "Hacktivists use hacking to make a political statement or push for an ideological change."
            },
            {
                question: "The pathway an attacker uses to enter a system is known as a(n):",
                options: [
                    "Exploit",
                    "Attack vector",
                    "Vulnerability",
                    "Payload"
                ],
                answer: 1,
                explanation: "An attack vector (like email, USB, or wireless) is the specific route taken to infiltrate a target."
            },
            {
                question: "A group of threat actors launched an attack against a bank that froze accounts belonging to their supporters. Which category do they fall into?",
                options: [
                    "Script Kiddies",
                    "Industrial espionage groups",
                    "Criminal syndicate group",
                    "Hacktivists"
                ],
                answer: 3,
                explanation: "Because the retaliation was motivated by support for a specific sociopolitical cause (supporters' accounts being frozen), it constitutes hacktivism."
            },
            {
                question: "An attacker crafts a phishing email targeting the employees in the accounting department telling them their account was breached and they must log in. What best describes this email?",
                options: [
                    "Spear phishing",
                    "Smishing",
                    "Spam",
                    "Watering hole"
                ],
                answer: 0,
                explanation: "Because the email is carefully targeted at a specific subgroup (the accounting department), it is spear phishing."
            },
            {
                question: "When an attacker follows an authorized employee into a secure building without swiping a card, they are exploiting a weakness via:",
                options: [
                    "Logical controls",
                    "Shoulder surfing",
                    "Tailgating",
                    "Spear Phishing"
                ],
                answer: 2,
                explanation: "Tailgating is a physical social engineering approach where an unauthorized person tags along behind an authorized one to bypass physical security."
            }
        ]
    },
    {
        title: "Threats, Vulnerabilities, and Risk Management",
        blocks: [
            {
                header: "Vulnerabilities & Exploits",
                html: `
                    <p>A <span class="highlight-term">vulnerability</span> is a weakness, or a hole in the system that makes the system exposed to the possibility of being attacked or harmed.</p>
                    <p>An <span class="highlight-danger">exploit</span> takes advantage of a vulnerability to cause unintended behavior.</p>
                    <div class="callout warning">
                        <strong>Software Bugs:</strong>
                        <p>Software bugs are flaws that cause unintentional damage. They are inevitable in a complex system. Attackers and malware often exploit software bugs to gain unauthorized access or cause damage.</p>
                        <p>Most software vendors provide <em>patches</em> (software updates) to fix these bugs and close any vulnerabilities throughout the planned lifecycle of their software.</p>
                    </div>
                `
            },
            {
                header: "Sources of Vulnerabilities",
                html: `
                    <p>Information systems may have vulnerabilities due to platforms, wrong configurations, third parties, patches, or zero-day vulnerabilities.</p>
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>1. Platforms</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <ul>
                                    <li><strong>Legacy Platforms:</strong> Enterprises still using an old platform with an old OS that cannot be updated anymore. With no security updates, these are the most vulnerable.</li>
                                    <li><strong>On-Premises Platforms:</strong> Once considered the secure model since everything is local. However, the continuous need for expansion and emerging technologies makes them harder to protect.</li>
                                    <li><strong>Cloud Platforms:</strong> Many organizations are moving to cloud platforms. However, since cloud resources are complex and accessible generally from anywhere, they introduce new vulnerabilities (often due to misconfiguration).</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>2. Configurations & Third Parties</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Configurations:</strong> Weak configurations and security settings include Default settings (set for ease of use, not security), Open ports and services, Unsecured root accounts, Open permissions (users accessing restricted files), Unsecure protocols, Weak encryption, and human Mistakes/errors.</p>
                                <p><strong>Third Parties:</strong> Outsourced services (code development, data storage) often grant access to a third party, which could introduce vulnerabilities as a result of improper system integration.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>3. Patches & Zero Day</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Patches:</strong> As important as patches are, they can create vulnerabilities due to difficulty patching firmware, vendors not automating or providing patches at all, or delays in patching OSs (waiting to test a patch before applying it).</p>
                                <p><strong>Zero Day:</strong> Vulnerabilities that have not been patched yet. The vulnerability could be known to the vendor but incomplete, or completely unknown.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Vulnerability Scanning",
                html: `
                    <p>A vulnerability scan is a frequent and ongoing process that continuously identifies vulnerabilities and monitors cybersecurity progress.</p>
                    <p>Vulnerability scans can assess vulnerabilities in:</p>
                    <ul>
                        <li>Applications, such as web apps.</li>
                        <li>Networks.</li>
                        <li>Databases and their configurations.</li>
                        <li>Hosts, such as critical servers and devices.</li>
                    </ul>
                    <div class="callout info">
                        <strong>CVE Database:</strong>
                        <p>The Mitre Common Vulnerabilities and Exposures (CVE) identifies vulnerabilities in software. Their updated list is used to feed vulnerability scanning software.</p>
                    </div>

                    <h4>Types of Vulnerability Scanning</h4>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Scan Type</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Credentialed Scan</strong></td>
                                    <td>Valid authentication credentials (usernames/passwords) are supplied to mimic an insider threat.</td>
                                </tr>
                                <tr>
                                    <td><strong>Non-credentialed Scan</strong></td>
                                    <td>No authentication information is provided.</td>
                                </tr>
                                <tr>
                                    <td><strong>Intrusive Scan</strong></td>
                                    <td>Attempts to <span class="highlight-danger">employ/exploit</span> any vulnerabilities that it finds (like a real attacker). More accurate but can impair the target system.</td>
                                </tr>
                                <tr>
                                    <td><strong>Nonintrusive Scan</strong></td>
                                    <td>Does not attempt to exploit the vulnerability; it only records it.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><em>Security personnel must assess discovered vulnerabilities based on Importance and Accuracy (discarding false positives).</em></p>
                `
            },
            {
                header: "Threats, Risks, and Impact",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Threats</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>A <span class="highlight-term">threat</span> is something that has the potential to cause harm. It could be malicious (intentional) or accidental. It could be external or internal.</p>
                                <p>Threats are often specific to environments: a virus might be problematic on Windows but have no effect on Linux.</p>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Risks</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><span class="highlight-term">Risk</span> is the likelihood that something bad will happen. For a risk to exist, there must be a vulnerability AND a threat that could exploit it.</p>
                                <ul>
                                    <li><em>Example 1:</em> Light a fire (Threat) near a wood structure (Vulnerability). You definitely have a Risk.</li>
                                    <li><em>Example 2:</em> Light a fire (Threat) near a concrete structure (No vulnerability). No credible risk since the threat doesn't have a vulnerability to exploit.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Impact</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Impact takes into account the <span class="highlight-danger">value of the asset</span> being threatened and uses it to calculate risk.</p>
                                <p><em>Example (Losing a USB drive):</em> If it contains public lecture slides, the impact is low. If it contains your final assignment, the impact is higher (must redo, risk of academic dishonesty).</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Risk Management & Defense in Depth",
                html: `
                    <p>Risk management refers to the steps taken to prevent/mitigate risks in an environment:</p>
                    <ol>
                        <li><strong>Identify assets:</strong> What is the most critical asset? (hardware, software, data).</li>
                        <li><strong>Identify threats:</strong> What threats could affect assets? (power outage, virus, breach).</li>
                        <li><strong>Assess vulnerabilities:</strong> Which fraction of thousands of threats are relevant?</li>
                        <li><strong>Assess risks:</strong> Using the Impact equation. If a vulnerability has no matching threat, there is no risk.</li>
                        <li><strong>Mitigate risks:</strong> Take measures (controls) to account for each threat.</li>
                    </ol>

                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Mitigation Control Type</th>
                                    <th>Examples</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Physical Controls</strong></td>
                                    <td>Fences, gates, cameras, fire suppression system.</td>
                                </tr>
                                <tr>
                                    <td><strong>Logical Controls</strong></td>
                                    <td>Access control (privileges), data encryption, intrusion detection systems (IDS).</td>
                                </tr>
                                <tr>
                                    <td><strong>Administrative Controls</strong></td>
                                    <td>Rules, laws, policies, procedures, guidelines.</td>
                                </tr>
                                <tr>
                                    <td><strong>Training</strong></td>
                                    <td>Educate users, because humans tend to override controls, turning them into useless safeguards.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="callout warning">
                        <strong>Defense in Depth:</strong>
                        <p>A strategy based on using <span class="highlight-danger">multiple overlapping security mechanisms</span>. Since nothing is 100% secure, defense in depth creates resistance should one layer fail. The goal is to place enough defensive measures to notice the attack and have time to prevent it.</p>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "Which term is defined as the probability that a threat will exploit a vulnerability?",
                options: [
                    "Impact",
                    "Exploit",
                    "Risk",
                    "Asset"
                ],
                answer: 2,
                explanation: "Risk is the intersection of threats exploiting vulnerabilities, producing a negative impact."
            },
            {
                question: "Software that scans for weaknesses without exploiting them is conducting a(n):",
                options: [
                    "Credentialed scan",
                    "Nonintrusive vulnerability scan",
                    "Penetration test",
                    "Active reconnaissance"
                ],
                answer: 1,
                explanation: "A nonintrusive vulnerability scan identifies flaws passively without attempting to leverage them to gain access."
            },
            {
                question: "A company has accounting software that only runs on Windows 7, which reached end of life in 2020. This is an example of:",
                options: [
                    "Misconfiguration vulnerabilities",
                    "Third-party vulnerabilities",
                    "Zero-day vulnerabilities",
                    "Legacy platform vulnerabilities"
                ],
                answer: 3,
                explanation: "Running outdated architecture that no longer receives security updates falls into the legacy platform category."
            },
            {
                question: "The primary goal of defense-in-depth is to:",
                options: [
                    "Eliminate all vulnerabilities",
                    "Provide multiple overlapping security controls",
                    "Increase performance",
                    "Document compliance"
                ],
                answer: 1,
                explanation: "Defense-in-depth ensures that if one mechanism (like a firewall) is compromised, other layers (like endpoint encryption or physical security) still protect the asset."
            },
            {
                question: "When an attacker tailgates into a secure building, they are bypassing a weakness in:",
                options: [
                    "Logical controls",
                    "Administrative controls",
                    "Physical controls",
                    "Encryption controls"
                ],
                answer: 2,
                explanation: "Physical controls (like fences, guards, cameras, or turnstiles) are designed to prevent physical access to the premises."
            }
        ]
    },
    {
        title: "Penetration Testing and Malware",
        blocks: [
            {
                header: "Penetration Testing & Rules of Engagement",
                html: `
                    <p><span class="highlight-term">Penetration testing (Pen Test)</span> is a simulated cyber attack against an information system to check for exploitable vulnerabilities.</p>
                    <p>Unlike vulnerability scanning, pen tests help the organization find deeper vulnerabilities and understand exactly how they can be exploited by following the thinking and methods of actual threat actors.</p>
                    <div class="callout warning">
                        <strong>Importance of Planning:</strong>
                        <p>If a pen test is not well planned, it may result in <em>scope creep</em> (expansion beyond the test's limitations) or lead to unnecessary legal issues.</p>
                    </div>

                    <h4>Rules of Engagement</h4>
                    <p>The rules of engagement define limitations and parameters to help plan the test:</p>
                    <ul>
                        <li><strong>Timing:</strong> When the test begins and how long it takes.</li>
                        <li><strong>Scope:</strong> What should be tested (web app, internal network, wireless, third-party services).</li>
                        <li><strong>Authorization:</strong> Prior written approval to conduct the test.</li>
                        <li><strong>Exploitation Level:</strong> What vulnerabilities can be exploited vs. which are off-limits.</li>
                        <li><strong>Communication:</strong> The tester must notify the organization upon initiation, discovery of a critical vulnerability, or emergencies.</li>
                        <li><strong>Cleanup:</strong> Tester removes installed software, scripts, and user accounts after the test.</li>
                        <li><strong>Reporting:</strong> Providing a full report with an executive summary and detailed findings.</li>
                    </ul>
                `
            },
            {
                header: "Pen Testing Teams & Types",
                html: `
                    <p>Tests can be conducted by internal security employees, external consultants, or crowdsourced pen testers (like Bug Bounty programs which offer monetary rewards).</p>
                    
                    <h4>The Color Teams</h4>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Team</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong style="color:var(--accent-red)">Red Team</strong></td>
                                    <td>The Attackers.</td>
                                </tr>
                                <tr>
                                    <td><strong style="color:var(--accent-blue)">Blue Team</strong></td>
                                    <td>The Defenders.</td>
                                </tr>
                                <tr>
                                    <td><strong>White Team</strong></td>
                                    <td>The Referees who enforce the rules of engagement.</td>
                                </tr>
                                <tr>
                                    <td><strong style="color:var(--accent-purple)">Purple Team</strong></td>
                                    <td>Provides real-time feedback to attackers and defenders to enhance the overall test.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h4>Types of Pen Tests</h4>
                    <ul>
                        <li><strong>Black Box:</strong> Tester is given no information and no special privileges.</li>
                        <li><strong>White Box:</strong> Tester is given full knowledge of the network and the source code of applications.</li>
                        <li><strong>Gray Box:</strong> Tester is given limited knowledge and access level.</li>
                    </ul>
                `
            },
            {
                header: "Phases of a Pen Test",
                html: `
                    <p>Attackers and Pen Testers usually follow these sequence of stages:</p>
                    <ol>
                        <li><strong>Reconnaissance (Footprinting):</strong> Gathering information about the organization. 
                            <ul>
                                <li><span class="highlight-term">Active:</span> Probing directly (e.g., War driving to find unprotected wireless networks).</li>
                                <li><span class="highlight-term">Passive:</span> Searching online for publicly accessible info (Open-Source Intelligence or OSINT).</li>
                            </ul>
                        </li>
                        <li><strong>Scanning:</strong> Checking network traffic and identifying open ports as potential entry points.</li>
                        <li><strong>Initial Exploit:</strong> Using a discovered vulnerability to gain initial access to the system.</li>
                        <li><strong>Establishing Persistence:</strong> Installing a backdoor to allow easier, long-term access in the future without reusing the initial exploit.</li>
                        <li><strong>Moving Laterally:</strong> Attempting to escalate to more advanced resources protected from standard users (privilege escalation).</li>
                        <li><strong>Accessing Data:</strong> Finding the ultimate target to collect, exfiltrate, or damage (e.g., stealing customer credit cards).</li>
                    </ol>
                `
            },
            {
                header: "Malware Classifications",
                html: `
                    <p><span class="highlight-danger">Malware (Malicious Software)</span> enters a computer without consent and performs unwanted, harmful actions. It is constantly evolving to avoid detection. Malware is classified based on its primary action:</p>
                    
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>1. Imprison (Ransomware & Cryptomalware)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <ul>
                                    <li><strong>Ransomware:</strong> Prevents a device from functioning until a fee is paid. Evades removal even after restarts.</li>
                                    <li><strong>Cryptomalware:</strong> Specifically encrypts all files on the device (and often connected servers/NAS limits) so they cannot be opened without a purchased decryption key.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>2. Launch (Virus, Worm, Bot)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Virus:</strong> Reproduces itself by inserting code into another file. Requires human action to spread (e.g., emailing the file).</p>
                                <ul>
                                    <li><em>File-based:</em> Attached to a file.</li>
                                    <li><em>Fileless:</em> Loaded directly into RAM using native OS processes. Persistent via the Windows Registry. Extremely difficult to detect because there is no file to scan.</li>
                                </ul>
                                <p><strong>Worm:</strong> Self-replicating and spreads itself over a network without human intervention. Often leaves a payload that deletes files or makes the PC remotely controllable.</p>
                                <p><strong>Bots & Botnets:</strong> Places the computer under remote control by a "bot herder" through a Command & Control (C&C) structure. Botnets are used for sending spam, ad fraud, spreading new malware, or mining cryptocurrency.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>3. Snoop (Keylogger & Spyware)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Keylogger:</strong> Captures keystrokes to steal passwords/PII. Can be software (which may also secretly record camera/screen) or a physical hardware device plugged into USB ports.</p>
                                <p><strong>Spyware:</strong> Tracking software deployed without consent used to monitor user activities (browsed pages, app usage).</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>4. Deceive (PUP, Trojan, RAT)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <ul>
                                    <li><strong>PUP (Potentially Unwanted Programs):</strong> Adware, search hijackers, or pop-ups inadvertently installed by users overlooking default checkboxes during setup.</li>
                                    <li><strong>Trojan:</strong> Executable program disguised as a benign app (e.g., a "free disk cleaner" that actually steals credit cards).</li>
                                    <li><strong>RAT (Remote Access Trojan):</strong> Gives the attacker unrestricted, remote administrative monitoring and control over the exact computer system.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>5. Evade (Backdoor, Logic Bomb, Rootkit)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <ul>
                                    <li><strong>Backdoor:</strong> Circumvents normal security protections. Sometimes left accidentally by developers.</li>
                                    <li><strong>Logic Bomb:</strong> Malicious code lying dormant in a legitimate program until a condition/event triggers it to execute (e.g., placed by a disgruntled employee).</li>
                                    <li><strong>Rootkit:</strong> Hides its presence (and other malware) by altering the deep "lower layers" of the Operating System.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Common File Types Risk Profile",
                html: `
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>File Format</th>
                                    <th>Security Threat Level Explanation</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>.txt</strong> (Plain text)</td>
                                    <td>Safest (Only 1 known exploit in history).</td>
                                </tr>
                                <tr>
                                    <td><strong>.html</strong> (Web Page)</td>
                                    <td>Can embed executing scripts.</td>
                                </tr>
                                <tr>
                                    <td><strong>.rtf, .docx, .xlsx</strong></td>
                                    <td>Rich text and Office docs can contain VBA Macros (executable visual basic code).</td>
                                </tr>
                                <tr>
                                    <td><strong>.jpg, .mp4, .png</strong></td>
                                    <td>Any binary file can host executable code and activate on user actions (e.g., hidden via steganography or false extensions).</td>
                                </tr>
                                <tr>
                                    <td><strong>.exe, .bat, .dll, .ps1</strong></td>
                                    <td>Direct executables or scripts; highest risk if not verified.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "In a penetration test, the team responsible for actively defending the network from the attacks is the:",
                options: [
                    "Red Team",
                    "Blue Team",
                    "White Team",
                    "Purple Team"
                ],
                answer: 1,
                explanation: "The Blue Team focuses on defending against attacks simulated by the Red Team."
            },
            {
                question: "Gathering publicly accessible online information to understand an organization's structure is known as:",
                options: [
                    "Active Footprinting",
                    "OSINT (Passive Reconnaissance)",
                    "Vulnerability Scanning",
                    "Establishing Persistence"
                ],
                answer: 1,
                explanation: "Open-Source Intelligence (OSINT) strictly uses publicly available information without directly interacting with or alerting the target."
            },
            {
                question: "Which type of malware executes without relying on a file by injecting code directly into RAM?",
                options: [
                    "Fileless virus",
                    "Logic bomb",
                    "Rootkit",
                    "Network Worm"
                ],
                answer: 0,
                explanation: "Fileless viruses avoid detection by existing only in memory and using native OS services rather than traditional files on a hard drive."
            },
            {
                question: "Malicious code that is dormant within a software application and executes only when a specific triggering event occurs is called a:",
                options: [
                    "Trojan",
                    "Keylogger",
                    "Logic bomb",
                    "Backdoor"
                ],
                answer: 2,
                explanation: "Logic bombs wait for a specific condition to be met (like a certain date or an employee being fired) before detonating their payload."
            },
            {
                question: "Which type of penetration test offers the attacker full access to network maps and application source code?",
                options: [
                    "Black Box test",
                    "Gray Box test",
                    "White Box test",
                    "Intrusive test"
                ],
                answer: 2,
                explanation: "White box testing simulates a scenario where the attacker has maximum internal knowledge, often matching an insider threat."
            }
        ]
    },
    {
        title: "Application Attacks & Endpoint Security",
        blocks: [
            {
                header: "Application Attacks on Web Servers",
                html: `
                    <p>Application attacks look for vulnerabilities in applications or manipulate applications in order to compromise them. A common target is Internet web servers, since they provide many more potential victims than a single personal computer.</p>
                    <p>A typical web server infrastructure receives HTTP requests from a client browser. The request is processed by the web application, which queries an internal database server, and returns an HTML response.</p>
                `
            },
            {
                header: "Common Web Application Attacks",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Cross-Site Scripting (XSS)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>Most web applications create dynamic content based on user input. A website that does not properly validate (sanitize) user input is vulnerable to XSS.</p>
                                <p>The attacker injects malicious JavaScript code as user input. When the page is loaded in the victim's browser, the malicious code is executed.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>SQL Injection</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>SQL is used to view and manipulate data stored in a relational database. SQL injection targets SQL servers by introducing crafted malicious SQL commands into user input fields.</p>
                                <p>This allows the attacker to extract restricted information from the database (like dumping user passwords) or manipulate existing data.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Cross-Site Request Forgery (CSRF)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Because HTTP is a stateless protocol (forgets you after each request), websites use authentication summary tokens called <span class="highlight-term">Cookies</span>.</p>
                                <p>If a user is currently authenticated on a website and is tricked into loading an attacker's malicious webpage, the victim's browser automatically sends the authentication cookie with the new background request.</p>
                                <p>The web server sees a valid cookie, so the attacker successfully performs an undesired function (like transferring funds) on the victim's behalf.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Software Memory and Exception Vulnerabilities",
                html: `
                    <p>Some attacks directly focus on vulnerabilities in the software coding rather than web protocols.</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Vulnerability</th>
                                    <th>Mechanism</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Memory Leak</strong></td>
                                    <td>App dynamically allocates memory but fails to free it when finished due to programming errors (e.g., missing garbage collection). Attackers exploit the low-memory system crash behavior.</td>
                                </tr>
                                <tr>
                                    <td><strong>Buffer Overflow</strong></td>
                                    <td>A process attempts to store data in RAM beyond the boundaries of a fixed-length storage buffer, overflowing into adjacent memory locations.</td>
                                </tr>
                                <tr>
                                    <td><strong>Integer Overflow</strong></td>
                                    <td>Attacker changes the value of a variable to something outside the intended range. (e.g., Storing 256 in an 8-bit integer maxed at 255 causes it to wrap around to 0).</td>
                                </tr>
                                <tr>
                                    <td><strong>Improper Exception Handling</strong></td>
                                    <td>Failing to gracefully handle errors. A common vector is <span class="highlight-danger">NULL pointer dereferencing</span>, which typically causes the program to abruptly crash or exit, creating a Denial of Service.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "External Software Components",
                html: `
                    <p>Third-party integrations can also present risks:</p>
                    <ul>
                        <li><strong>API (Application Program Interface):</strong> Allows developers to access external services. Vulnerabilities here expose restricted resources.</li>
                        <li><strong>Device Drivers:</strong> Software controlling external hardware. Attackers may alter drivers to execute malicious system-level commands.</li>
                        <li><strong>DLL (Dynamic-Link Library):</strong> A repository of code/data used by multiple programs. Attackers inject code into running processes via DLL injection to hijack their function.</li>
                    </ul>
                `
            },
            {
                header: "Securing & Hardening Endpoints",
                html: `
                    <p>An <span class="highlight-term">endpoint</span> is any connected device (PC, smartphone, wearable). Desktops and laptops require the most attention because they host local data and usually connect to sensitive corporate networks.</p>

                    <h4>1. Confirming Boot Integrity</h4>
                    <p>Early computers used BIOS (stored in flash memory), which became vulnerable to deep BIOS malware infection. Modern computers use <span class="highlight-term">UEFI</span> paired with Secure Boot.</p>
                    <p>UEFI uses the hardware as the starting point (harder to modify than software) and ensures the computer boots using only software digitally trusted by the manufacturer.</p>

                    <h4>2. Protecting from Attacks (Monitoring Software)</h4>
                    <ul>
                        <li><strong>Antivirus (AV):</strong> Originally used signature-based static analysis (inspecting code against known threats). Modern AV uses heuristic dynamic analysis (analyzing suspect behavior).</li>
                        <li><strong>Antimalware:</strong> Wider protection suite including antispyware and spam monitoring.</li>
                        <li><strong>HIDS & HIPS:</strong> Host Intrusion Detection Systems (merely alert) vs Host Intrusion Prevention Systems (blocks attacks following strict rules).</li>
                        <li><strong>EDR (Endpoint Detection and Response):</strong> Advanced tools that aggregate data from multiple endpoints to a central database and perform sophisticated pattern/anomaly analytics.</li>
                    </ul>

                    <h4>3. Hardening Endpoints</h4>
                    <div class="callout warning">
                        <strong>OS Security Configuration:</strong>
                        <p>Endpoint hardening demands automated Patch Management, disabling unnecessary default accounts/ports, employing Least Functionality (preventing users from altering security settings), and utilizing OS features like Windows 10 Tamper Protection to strictly defend registry modifications.</p>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "An attacker injects a malicious script via user input which later executes inside another user's browser viewing the site. What attack is this?",
                options: [
                    "SQL Injection",
                    "Cross-Site Scripting (XSS)",
                    "Cross-Site Request Forgery (CSRF)",
                    "NULL pointer dereferencing"
                ],
                answer: 1,
                explanation: "XSS occurs when malicious scripts are injected into otherwise benign and trusted web sites, usually due to lack of input validation."
            },
            {
                question: "Which of the following occurs when an application attempts to store data in RAM outside the designated boundaries of a fixed-length storage variable?",
                options: [
                    "Memory leak",
                    "Integer overflow",
                    "Buffer overflow",
                    "DLL injection"
                ],
                answer: 2,
                explanation: "A buffer overflow happens when the volume of data exceeds the storage capacity of the memory buffer, spilling into adjacent memory addresses."
            },
            {
                question: "Which attack takes advantage of the fact that a browser automatically sends authentication cookies with background HTTP requests?",
                options: [
                    "CSRF",
                    "XSS",
                    "SQL Injection",
                    "Buffer Overflow"
                ],
                answer: 0,
                explanation: "Cross-Site Request Forgery (CSRF) abuses the browser's automatic inclusion of authenticated cookies to force unintended state-changing actions."
            },
            {
                question: "Which of the following is considered the most robust endpoint defense application due to its ability to aggregate data across multiple endpoints and detect complex behavioral anomalies?",
                options: [
                    "HIDS",
                    "Antivirus (Static Analysis)",
                    "HIPS",
                    "EDR (Endpoint Detection and Response)"
                ],
                answer: 3,
                explanation: "EDR tools are far more robust than standard HIDS/HIPS as they use aggregated telemetry and advanced analytics to spot patterns of compromise."
            },
            {
                question: "Modern computers improve boot security over old BIOS systems by using hardware-based verification known as:",
                options: [
                    "Dynamic Analysis",
                    "UEFI and Secure Boot",
                    "Tamper Protection",
                    "Group Policy"
                ],
                answer: 1,
                explanation: "UEFI with Secure Boot uses hardware roots of trust to ensure the endpoints only load digitally verified, manufacturer-trusted boot software."
            }
        ]
    },
    {
        title: "Basic Cryptography",
        blocks: [
            {
                header: "Cryptography vs. Steganography",
                html: `
                    <p><span class="highlight-term">Cryptography</span> transforms information into unintelligible (secure) form (scrambling data) so unauthorized persons cannot access it.</p>
                    <p><span class="highlight-term">Steganography</span> means hiding the <em>existence</em> of the data entirely. Traditionally, this was invisible ink. Digitally, we embed hidden secret texts inside the unused portions or <span class="highlight-term">metadata</span> of image, audio, or video files.</p>
                `
            },
            {
                header: "Terminology & Kerckhoff's Principle",
                html: `
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Term</th>
                                    <th>Definition</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Plaintext / Cleartext</strong></td>
                                    <td>Unencrypted data. (Cleartext usually implies it is transmitted/stored without intention of encryption).</td>
                                </tr>
                                <tr>
                                    <td><strong>Ciphertext</strong></td>
                                    <td>The scrambled, unreadable output of encryption.</td>
                                </tr>
                                <tr>
                                    <td><strong>Cipher</strong></td>
                                    <td>The mathematical algorithm taking plaintext as input and transforming it into ciphertext.</td>
                                </tr>
                                <tr>
                                    <td><strong>Key</strong></td>
                                    <td>The unique value/password used by the algorithm to produce ciphertext.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="callout warning">
                        <strong>Kerckhoff's Principle:</strong>
                        <p>States that only the <em>Key</em> (not the algorithm itself) should be kept secret. If a crypto system relies on a secret algorithm and it leaks, the whole system fails. Therefore, modern algorithms are public and well known.</p>
                    </div>
                `
            },
            {
                header: "Historical Ciphers (Substitution vs. Transposition)",
                html: `
                    <p>Cryptography works by combining two techniques:</p>
                    <ol>
                        <li><strong>Substitution:</strong> Substitute one letter with another.</li>
                        <li><strong>Transposition:</strong> Re-arrange the order of the letters in the message.</li>
                    </ol>

                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Caesar & ROT-13 Ciphers (Substitution)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>One of the oldest keyed substitution algorithms. Shifts the alphabet by a certain number factor. Julius Caesar used a key of 3.</p>
                                <p><strong>ROT-13</strong> is the exact same cipher but with a strictly defined key shift of 13.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Pigpen & Vigenère Ciphers (Substitution)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Pigpen:</strong> A keyless substitution cipher used by Freemasons. Letters are substituted by the geometric symbol enclosing them.</p>
                                <p><strong>Vigenère:</strong> Generalizes the Caesar cipher using a repeating password as a key on a two-axis grid, drastically increasing complexity over a single fixed numerical shift.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Rail Fence Cipher (Transposition)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Also known as the Zig-Zag cipher. The letters are written diagonally downwards and upwards on successive lines, then read off in rows sequentially. It scrambles the order of the text rather than substituting the letters.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Modern Cryptography: Operations & Hashing",
                html: `
                    <p>Modern crypto uses rigorous math and immense computer processing. They operate via:</p>
                    <ul>
                        <li><span class="highlight-term">Stream Ciphers:</span> Encrypts one character at a time.</li>
                        <li><span class="highlight-term">Block Ciphers:</span> Manipulates an entire block of text at one time (e.g., 8 or 16 bytes).</li>
                        <li><span class="highlight-term">Sponge Functions:</span> Takes strings of any length and returns strings of requested variable length.</li>
                    </ul>

                    <h4>Hash Algorithms (Message Digests)</h4>
                    <p>Hash algorithms take a file or string and output a digital fingerprint. A secure hash MUST have three characteristics:</p>
                    <ol>
                        <li><strong>Fixed size output:</strong> The digest of one letter or an entire essay is exactly the same length.</li>
                        <li><strong>Collision resistant:</strong> It produces entirely unique output for each different input.</li>
                        <li><strong>One-way encryption:</strong> The digest cannot be mathematically reversed to reveal the original data.</li>
                    </ol>

                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Hash Standard</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>MD5 / SHA-1</strong></td>
                                    <td>Weak; no longer recommended.</td>
                                </tr>
                                <tr>
                                    <td><strong>SHA-2</strong></td>
                                    <td>Currently considered highly secure (SHA-256, SHA-512).</td>
                                </tr>
                                <tr>
                                    <td><strong>SHA-3</strong></td>
                                    <td>Newest; highly suitable for low-power IoT constraints.</td>
                                </tr>
                                <tr>
                                    <td><strong>RIPEMD</strong></td>
                                    <td>Uses two completely independent parallel chains of computation merged at the end.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Symmetric vs. Asymmetric Algorithms",
                html: `
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Property</th>
                                    <th>Symmetric Cryptography</th>
                                    <th>Asymmetric Cryptography</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Key System</strong></td>
                                    <td>Uses the <span class="highlight-danger">SAME</span> single private key to both encrypt and decrypt data.</td>
                                    <td>Uses a <span class="highlight-term">Key Pair</span> (1 Public, 1 Private). Message encrypted with one is decrypted with the other.</td>
                                </tr>
                                <tr>
                                    <td><strong>Speed & Length</strong></td>
                                    <td>Very Fast speed. Small key sizes (~100 bits).</td>
                                </tr>
                                <tr>
                                    <td><strong>Key Complexity</strong></td>
                                    <td>Requires sharing secret keys. In a network of <em>n</em> users, requires <code>n(n-1)/2</code> keys! Highly difficult to securely distribute keys.</td>
                                    <td>Only requires 1 key pair per user (<code>2n</code> keys total). Solves key-distribution problem instantly.</td>
                                </tr>
                                <tr>
                                    <td><strong>Digital Signing</strong></td>
                                    <td>NO digital signing capability.</td>
                                    <td>YES! Permits digital signing/nonrepudiation.</td>
                                </tr>
                                <tr>
                                    <td><strong>Notable Examples</strong></td>
                                    <td>AES, Blowfish, RC4, 3DES</td>
                                    <td>RSA, Elliptic Curve (ECC), Diffie-Hellman</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="callout warning">
                        <strong>How Asymmetric Works:</strong>
                        <p>If Ali wants to send a secure message to Sameera, Ali uses <em>Sameera's Public Key</em> to encrypt it. Because the keys are mathematically paired, ONLY <em>Sameera's private key</em> can decrypt it.</p>
                        <p>In practice, Asymmetric algorithms (slow) are used to securely exchange a session key, which is then used by a Symmetric algorithm (fast) for the bulk data transfer.</p>
                    </div>
                `
            },
            {
                header: "Key Exchange & Usage Postures",
                html: `
                    <p><strong>Diffie-Hellman (DH):</strong> Allows Alice and Bob to securely generate identical symmetric secret keys across an insecure medium independently using shared public prime numbers, without ever transmitting the secret key.</p>
                    <p><strong>ECC (Elliptic Curve Cryptography):</strong> Uses algebraic structures of elliptic curves rather than factoring huge primes (RSA). Demands smaller key sizes leading to faster computation and drastically lower power consumption (ideal for mobile devices).</p>
                    
                    <p><strong>Data application goals of cryptography:</strong></p>
                    <ul>
                        <li><strong>Confidentiality:</strong> Only authorized parties view.</li>
                        <li><strong>Integrity:</strong> Evidence it wasn't modified.</li>
                        <li><strong>Authentication:</strong> Sender verified.</li>
                        <li><strong>Nonrepudiation:</strong> User cannot deny they performed the action (provided by Asymmetric Digital Signatures).</li>
                    </ul>
                    <p>Protection of Data at Rest is achieved through Hardware Security Modules (HSM), Self-Encrypting Drives (SED), or OS-level software (BitLocker, FileVault).</p>
                `
            }
        ],
        quiz: [
            {
                question: "Which of the following principles maintains that the security of an encryption system should rely solely on the secrecy of the key, not the algorithm?",
                options: [
                    "Kerckhoff's Principle",
                    "Perfect Forward Secrecy",
                    "Steganography",
                    "Nonrepudiation"
                ],
                answer: 0,
                explanation: "Kerckhoff's principle asserts that cryptographic algorithms should be public and robust; only the unique keys need to be kept secret."
            },
            {
                question: "Embedding a hidden text message within the metadata of an image file to cloak the existence of the communication illustrates:",
                options: [
                    "Hashing",
                    "Diffie-Hellman Exchange",
                    "Steganography",
                    "Block Cipher"
                ],
                answer: 2,
                explanation: "Steganography is the art of hiding data within other seemingly innocuous data formats so its existence is unnoticed."
            },
            {
                question: "Which hashing algorithm characteristic guarantees that a hash cannot be reverse-engineered back into its original plaintext?",
                options: [
                    "Collision resistance",
                    "One-way encryption",
                    "Fixed size output",
                    "Digital Signing"
                ],
                answer: 1,
                explanation: "A true hash function is entirely one-way; it destroys information during the hashing process, making decryption impossible."
            },
            {
                question: "If Bob wants to send an encrypted, confidential email to Alice using asymmetric cryptography, which key should he use to encrypt the message?",
                options: [
                    "Bob's Private Key",
                    "Alice's Private Key",
                    "Bob's Public Key",
                    "Alice's Public Key"
                ],
                answer: 3,
                explanation: "Bob must use Alice's publicly available key to encrypt. Because the keys are mathematically linked, only Alice holds the matching private key required to decrypt it."
            },
            {
                question: "Which asymmetric cryptographic algorithm leverages the algebraic structures of curves to provide strong security with significantly lower power consumption and smaller key sizes?",
                options: [
                    "RSA",
                    "AES",
                    "Elliptic Curve Cryptography (ECC)",
                    "Blowfish"
                ],
                answer: 2,
                explanation: "ECC relies on elliptic curves over prime properties (like RSA does), making it much faster and highly efficient for mobile device cryptography."
            }
        ]
    },
    {
        title: "Digital Certificates & Cryptographic Protocols",
        blocks: [
            {
                header: "Digital Signatures",
                html: `
                    <p>Asymmetric cryptography can be used to prevent unauthorized access to data in transport (encrypting with a Public key) but it can also be used to verify the <span class="highlight-term">identity of the sender</span> via Digital Signatures.</p>
                    <p>If a message can be decrypted with a user's Public Key, it MUST have been encrypted by that specific user using their Private Key.</p>
                    <div class="callout warning">
                        <strong>Steps for Digital Signing:</strong>
                        <ol>
                            <li>Sender hashes the message to create a digest.</li>
                            <li>Sender encrypts the digest with their <span class="highlight-danger">Private Key</span>. This encrypted digest IS the digital signature.</li>
                            <li>Receiver decrypts the signature using the Sender's Public Key.</li>
                            <li>Receiver independently hashes the message and compares it to the decrypted digest. If they match, the message is authentic and unaltered.</li>
                        </ol>
                    </div>
                    <p><strong>Benefits:</strong> Protects message integrity, verifies the sender, and provides <span class="highlight-term">Nonrepudiation</span> (the sender cannot deny they sent it).</p>
                    <p><strong>Weakness:</strong> It only proves who the owner of the private key is, but not the actual true identity of the person (anyone could generate a keypair and claim to be "Mr. Instructor" if you've never met them).</p>
                `
            },
            {
                header: "Digital Certificates and PKI",
                html: `
                    <p>To solve the identity problem, we rely on a <span class="highlight-term">Trusted Third Party</span> known as a Certificate Authority (CA).</p>
                    <p>A <span class="highlight-term">Digital Certificate</span> is a secure container for a public key. It contains the owner's name, public key, issuer, expiration date, and is heavily backed by the <strong style="color:var(--accent-purple)">Digital Signature of the CA</strong>.</p>
                    
                    <h4>Trust Models & Certificate Chaining</h4>
                    <ul>
                        <li><strong>Third-party trust:</strong> Two individuals trust each other because they both trust the same third-party CA.</li>
                        <li><strong>Hierarchical / Certificate Chaining:</strong> Creates a path linking user certificates through intermediate CAs up to a single Root CA. The Root CA certificate is self-signed since there is no higher authority.</li>
                    </ul>

                    <h4>Public Key Infrastructure (PKI)</h4>
                    <p>PKI describes the mechanisms for securely creating, storing, exchanging, and destroying keys and digital certificates. CAs manage the lifecycle of certificates:</p>
                    <ul>
                        <li><strong>Creation:</strong> Issued after a Certificate Signing Request (CSR) is validated.</li>
                        <li><strong>Revocation:</strong> Handled before expiration if a private key is exposed. Listed in a publicly accessible <span class="highlight-danger">Certificate Revocation List (CRL)</span>.</li>
                        <li><strong>Expiration:</strong> End of the crypto lifecycle.</li>
                    </ul>
                `
            },
            {
                header: "Cryptographic Protocols",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>SSL & TLS (Web Protocols)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p><strong>SSL (Secure Socket Layer):</strong> Early web encryption standard (v3.0). It is highly vulnerable to <span class="highlight-danger">SSL Stripping attacks</span> (where an attacker intercepts the initial HTTP request and forces a downgrade, keeping the connection unsecured).</p>
                                <p><strong>TLS (Transport Layer Security):</strong> The modern replacement for SSL (current version v1.3). Much more secure.</p>
                                <p><strong>HTTPS:</strong> Plain HTTP sent over SSL or TLS on Port 443.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>SSH & S/MIME (Shells & Emails)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>SSH (Secure Shell):</strong> Encrypted alternative to the legacy Telnet protocol used for accessing remote computers securely. Includes utilities like slogin, ssh, and scp.</p>
                                <p><strong>S/MIME:</strong> Describes how encryption and digital certificates can be included in the body of an electronic email message to secure communications.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>IPsec & SRTP (Network & VoIP)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>SRTP:</strong> Secure Real-time Transport Protocol adds message authentication and confidentiality for Voice over IP (VoIP) communications.</p>
                                <p><strong>IPsec:</strong> Secures Internet Protocol sessions at the OS level (completely transparent to applications and users). It features three components:</p>
                                <ul>
                                    <li><em>AH (Authentication Header):</em> Authenticates packets via encrypted headers.</li>
                                    <li><em>ESP (Encapsulating Security Payload):</em> Encrypts every packet for confidentiality.</li>
                                    <li><em>ISAKMP/Oakley:</em> Generates the shared keys.</li>
                                </ul>
                                <p>IPsec operates in <strong>Transport Mode</strong> (encrypts only data) or <strong>Tunnel Mode</strong> (encrypts both data and headers).</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "Anna receives a message that was digitally signed by Omar. What must Anna's computer do to verify the signature and the integrity of the message?",
                options: [
                    "Decrypt the signature using Anna's private key and compare the hash.",
                    "Decrypt the signature using Omar's private key and compare the hash.",
                    "Decrypt the signature using Omar's public key, and compare the result to the hash of the message.",
                    "Encrypt the signature using Anna's public key."
                ],
                answer: 2,
                explanation: "To verify a digital signature, the receiver must decrypt the signature using the sender's public key, proving the sender used their private key to sign it. They then compare the resulting digest with their own hash of the message to verify integrity."
            },
            {
                question: "Which of the following creates a verifiable path linking a website's server certificate through intermediate Certificate Authorities all the way up to a trusted Root CA?",
                options: [
                    "Digital Signatures",
                    "Certificate Chaining",
                    "SSL Stripping",
                    "S/MIME"
                ],
                answer: 1,
                explanation: "Certificate Chaining establishes a continuous web of trust pointing back to a universally trusted Root CA."
            },
            {
                question: "An early cryptographic protocol is highly vulnerable to an attack where the attacker intercepts the client's initial unsecured HTTP request, preventing the redirect to HTTPS, keeping communications in plaintext. What is this attack?",
                options: [
                    "IPsec Tunneling",
                    "Certificate Revocation",
                    "SSH Brute Force",
                    "SSL Stripping"
                ],
                answer: 3,
                explanation: "SSL Stripping forcefully downgrades a connection from secure (HTTPS/SSL) to unencrypted HTTP."
            },
            {
                question: "Which transparent cryptographic protocol suite operates at the Operating System layer to secure communications and utilizes Authentication Headers (AH) and Encapsulating Security Payloads (ESP)?",
                options: [
                    "S/MIME",
                    "IPsec",
                    "SSH",
                    "SRTP"
                ],
                answer: 1,
                explanation: "IPsec works natively within the OS/network layer, requiring no direct changes to applications to encrypt/authenticate network packets."
            },
            {
                question: "If a user's private key is unexpectedly compromised or stolen before its official expiration date, what mechanism is used to immediately invalidate the associated Digital Certificate?",
                options: [
                    "Certificate Revocation List (CRL)",
                    "Certificate Signing Request (CSR)",
                    "Self-Signing",
                    "Key Escrow"
                ],
                answer: 0,
                explanation: "CAs maintain a CRL to block certificates that are no longer trustworthy due to compromise or administrative changes."
            }
        ]
    },
    {
        title: "Mobile & Embedded Devices Security",
        blocks: [
            {
                header: "Mobile Devices & Deployment Strategies",
                html: `
                    <p>Mobile devices extend beyond laptops to smartphones, tablets, and wearables. They connect via cellular networks (directed by Mobile Telecommunications Switching Offices), Wi-Fi, Bluetooth, and USB.</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Deployment Model</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Corporate Owned</strong></td>
                                    <td>Purchased by enterprise; used strictly for business.</td>
                                </tr>
                                <tr>
                                    <td><strong>COPE</strong></td>
                                    <td><em>Corporate Owned Personally Enabled:</em> Employees choose from a company-approved list of devices. Company pays, but device handles both business and personal data.</td>
                                </tr>
                                <tr>
                                    <td><strong>BYOD</strong></td>
                                    <td><em>Bring Your Own Device:</em> Users bring their own personal hardware to access corporate networks. Highest security risk but lowest cost to enterprise.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Mobile Vulnerabilities",
                html: `
                    <ul>
                        <li><strong>Physical Security:</strong> Portability inherently increases the risk of loss or theft.</li>
                        <li><strong>Limited OS Updates:</strong> Firmware Over-The-Air (OTA) updates are often artificially restricted by Android manufacturers after 2 years to drive new sales, leaving older devices permanently vulnerable.</li>
                        <li><strong>Location Tracking:</strong> Geolocation and Geo-tagging in photos map out user movements, risking physical tracking.</li>
                        <li><strong>Connection Exploits:</strong> Sharing internet feeds via <span class="highlight-term">Tethering</span> can accidentally spread malware. Public hotspots invite eavesdropping.</li>
                    </ul>
                    
                    <div class="callout warning">
                        <strong>Untrusted Content & Sideloading:</strong>
                        <p>Officially, mobile devices block the installation of unapproved apps. However, <strong>Jailbreaking (iOS)</strong> and <strong>Rooting (Android)</strong> bypass these OS restrictions. This permits <span class="highlight-danger">Sideloading</span>, the highly dangerous practice of installing apps directly from unverified third-party domains outside the official app stores.</p>
                        <p>Additionally, malicious QR codes (capable of holding 4,296 characters) can trick users into loading dangerous URLs instantly.</p>
                    </div>
                `
            },
            {
                header: "Protecting Mobile Platforms",
                html: `
                    <p>Securing fleets of mobile devices requires a multi-layered approach using specialized software, primarily <strong>Mobile Device Management (MDM)</strong> tools which allow administrators to quarantine jailbroken devices or selectively erase corporate data.</p>
                    
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Encryption & Authentication</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>Screen locks (PIN, facial recognition) must enforce device-level authentication. Modern mobile OS variants enable Native Full Disk Encryption by default when the device is locked.</p>
                                <p>To protect BYOD ecosystems, enterprises use <span class="highlight-term">Containerization</span> to physically separate and encrypt business data segments away from personal data.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Loss & Theft Services</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Modern OSs enable loud forced alarms, GPS mapping (reporting last known location before battery death), remote lockouts with custom login messages, <span class="highlight-danger">remote wipes</span> (nuking all data natively), and thief picture apps that email the attacker's face after failed PIN entries.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Embedded Systems & IoT Constraints",
                html: `
                    <p>Embedded systems consist of narrowly focused hardware/software within a larger system. Examples include:</p>
                    <ul>
                        <li><strong>Raspberry Pi:</strong> Credit-card sized logic controllers.</li>
                        <li><strong>ICS/SCADA:</strong> Industrial Control Systems that autonomously operate heavy machinery (water valves, motors, pipelines).</li>
                        <li><strong>Specialized Endpoints:</strong> Smart car sonar brakes, medical pacemakers, and HVAC environmental systems.</li>
                        <li><strong>Internet of Things (IoT):</strong> Smart appliances (coffee makers, bulbs) connected globally to send/receive trigger data.</li>
                    </ul>

                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Severe IoT Security Constraints</th>
                                    <th>Impacts</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Low Power & Processing</strong></td>
                                    <td>Cannot execute mathematically intense Cryptography. Basic protocols only.</td>
                                </tr>
                                <tr>
                                    <td><strong>Inability to Patch</strong></td>
                                    <td>Millions of smart devices exist with vulnerabilities permanently burned into their static firmware.</td>
                                </tr>
                                <tr>
                                    <td><strong>Weak Defaults</strong></td>
                                    <td>Most IoT ships with universal admin passwords (e.g. 123456) to reduce support costs.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><em>Recommendation:</em> Due to the lack of worldwide security legislation, users should ALWAYS change default passwords, force updates when uniquely available, and instantly segregate all IoT gadgets onto dedicated <span class="highlight-term">Guest Networks</span> isolated from critical computing systems.</p>
                `
            }
        ],
        quiz: [
            {
                question: "Which of the following is required to bypass OS restrictions on Android to enable downloading and installing unapproved apps from third-party websites?",
                options: [
                    "Tethering",
                    "Jailbreaking",
                    "Rooting",
                    "Containerization"
                ],
                answer: 2,
                explanation: "Rooting (on Android) or Jailbreaking (on iOS) grants the user elevated privileges, circumventing OS locks and permitting the sideloading of unapproved applications."
            },
            {
                question: "An organization allows employees to select a mobile device from a pre-approved list. The device is paid for by the enterprise, but the employee is allowed to use it for both work and personal activities. Which deployment model is this?",
                options: [
                    "COPE",
                    "Corporate Owned",
                    "BYOD",
                    "MDM"
                ],
                answer: 0,
                explanation: "Corporate Owned Personally Enabled (COPE) offers users the freedom to use enterprise-funded devices for personal functionality."
            },
            {
                question: "Which technology is specifically used to architecturally separate enterprise applications and data from a user's personal data on the same physical mobile device?",
                options: [
                    "Sideloading",
                    "Tethering",
                    "Geo-tagging",
                    "Containerization"
                ],
                answer: 3,
                explanation: "Containerization (or segment storage) builds an encrypted, isolated wall around enterprise data on BYOD endpoints."
            },
            {
                question: "What is the primary vulnerability affecting Industrial Control Systems (ICS) and standard Internet of Things (IoT) devices like smart coffee makers?",
                options: [
                    "Susceptibility to UI spoofing.",
                    "Lack of compute power resulting in weak default passwords and inability to execute strong cryptography.",
                    "Over-aggressive OS firmware updates bricking the devices.",
                    "Lack of third party sideloading applications."
                ],
                answer: 1,
                explanation: "Most IoT and embedded logic systems are built cheaply with minimal processing power, making modern encryption impossible and relying entirely on easily-hacked default remote passwords."
            },
            {
                question: "What immediate network topology defense should a user apply to protect their main computers from vulnerabilities present in IoT devices?",
                options: [
                    "Place all IoT devices on an isolated Guest Network.",
                    "Jailbreak the IoT devices.",
                    "Enable remote wipe on the devices.",
                    "Rely on the device's native SCADA protections."
                ],
                answer: 0,
                explanation: "Moving IoT devices to an isolated guest network ensures that if they are compromised via weak passwords, the attacker cannot pivot laterally into personal computers on the main network."
            }
        ]
    },
    {
        title: "Authentication",
        blocks: [
            {
                header: "Access Control (AAA)",
                html: `
                    <p>Access control is the strict process of granting or denying approval to use specific resources. It relies on the AAA framework:</p>
                    <ul>
                        <li><strong>Authentication:</strong> Validates the credentials to ensure the user is genuine (not an imposter).</li>
                        <li><strong>Authorization:</strong> Grants the user access to resources based on assigned permissions.</li>
                        <li><strong>Accounting (Audit):</strong> Makes the user responsible by recording and verifying all actions taken.</li>
                    </ul>

                    <h4>Authentication Factors</h4>
                    <p>Depending on how many factors are used, systems provide Single-Factor Authentication (SFA), 2FA, or Multi-Factor Authentication (MFA).</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Factor Category</th>
                                    <th>Description & Examples</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Knowledge Factor</strong></td>
                                    <td>Something you <em>know</em>. (Password, PIN).</td>
                                </tr>
                                <tr>
                                    <td><strong>Possession Factor</strong></td>
                                    <td>Something you <em>have</em>. (Bank card, smartphone, Windowed time-token keyfob, USB security key).</td>
                                </tr>
                                <tr>
                                    <td><strong>Biometrics Factor</strong></td>
                                    <td>Something you <em>are</em>. Unique physiological characteristics (Fingerprint, Retinal IR scan, Facial Nodal Points).</td>
                                </tr>
                                <tr>
                                    <td><strong>Attributes</strong></td>
                                    <td>Somewhere you are (Geolocation), or something you do (Behavior/Keystroke dynamics).</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Passwords: Weaknesses and Attacks",
                html: `
                    <p>Passwords are the most common knowledge factor, but they heavily strain human memory. Users often reuse passwords across multiple accounts, leading to <span class="highlight-danger">Credential Stuffing</span> attacks (an attacker breaking one password and accessing 20 different sites with it).</p>

                    <h4>Types of Password Attacks</h4>
                    <ul>
                        <li><strong>Guessing & Shoulder Surfing:</strong> Visually watching a keypad.</li>
                        <li><strong>Brute Forcing:</strong> Trying all combinations. Mitigated by disabling logins after 5 failed attempts.</li>
                        <li><strong>Password Spraying:</strong> Taking one heavily used password (like "123456") and attempting it across thousands of different user accounts sequentially.</li>
                        <li><strong>Password Dumps:</strong> Stealing massive databases of cleartext or hashed passwords directly from compromised servers.</li>
                    </ul>
                `
            },
            {
                header: "Hash Attacks and Password Security Enhancements",
                html: `
                    <p>To mitigate database dumps, companies store irreversible Hashes (Digests). However, attackers can perform: </p>
                    <ul>
                        <li><span class="highlight-term">Offline Brute Force:</span> Hashing every possible combination offline to check against the dumped digest list.</li>
                        <li><span class="highlight-term">Dictionary Attack:</span> Hashing millions of common dictionary words to check against the dump.</li>
                        <li><span class="highlight-danger">Rainbow Table Attack:</span> Using a massively compressed, pre-computed table of related and sequenced password hashes to instantly crack dumped databases.</li>
                    </ul>

                    <div class="callout warning">
                        <strong>Defending Password Digests:</strong>
                        <p><strong>Salting:</strong> Adding a random string to the user's password before hashing it, preventing the use of Rainbow Tables.</p>
                        <p><strong>Key Stretching:</strong> Intentionally utilizing slow hashing algorithms (like bcrypt, PBKDF2, Argon2) instead of fast ones like MD5. This adds a millisecond to standard logins, but critically cripples the speed of offline brute force attacks attempting millions of hashes per second.</p>
                    </div>

                    <h4>Password Length</h4>
                    <p>Password length is mathematically more important than extreme complexity. The number of possibilities equals <code>(count of useable characters)^(password length)</code>.</p>
                `
            },
            {
                header: "Biometrics Limitations",
                html: `
                    <p>Physiological biometrics (Fingerprints, Retinal scans, Iris webcams) are expensive to implement and cannot be changed if the stored data is leaked (you cannot grow a new fingerprint).</p>
                    <p>They also suffer from calibration errors:</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Error Type</th>
                                    <th>Definition</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong style="color:var(--accent-red)">False Negative</strong></td>
                                    <td>An imposter is dangerously ACCEPTED as genuine.</td>
                                </tr>
                                <tr>
                                    <td><strong>False Positive</strong></td>
                                    <td>A legitimate user is incorrectly REJECTED.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>Cognitive Biometrics</strong> (like Windows Picture Password) use behavioral gestures (tapping specific points on an image) based on a user's life experiences, functioning as knowledge-based authentication.</p>
                `
            },
            {
                header: "Secure Authentication Technologies",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>SSO and SAML</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p><strong>Single Sign-On (SSO):</strong> Using one local authentication credential to access multiple internal applications.</p>
                                <p><strong>SAML:</strong> Security Assertion Markup Language is an XML standard allowing completely different web domains to securely exchange user authentication data locally (e.g. "Log in with Google/Facebook"). The identity provider proves you are logged in without sharing your actual password with the destination site.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>RADIUS & TACACS+</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>RADIUS:</strong> Remote Authentication Dial In User Service. It securely authenticates users via a centralized server. Endpoint devices NEVER send requests directly to the main server; instead, the connection device (like a Wireless Access Point) acts as the RADIUS Client, securely negotiating with the centralized RADIUS Database Server.</p>
                                <p><strong>TACACS+:</strong> A highly similar, Cisco-proprietary centralized authentication technology.</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "Which password attack involves attempting one common weak password (such as 'password123') against thousands of different usernames to avoid triggering account lockouts?",
                options: [
                    "Brute Forcing",
                    "Password Spraying",
                    "Rainbow Table Attack",
                    "Credential Stuffing"
                ],
                answer: 1,
                explanation: "Password spraying targets specific weak passwords across a wide array of users, rather than trying thousands of passwords on a single user."
            },
            {
                question: "To critically slow down offline password cracking attacks against a stolen database, security engineers use intentionally slow hashing algorithms like bcrypt or PBKDF2. What is this technique called?",
                options: [
                    "Key Stretching",
                    "Salting",
                    "Session Replay",
                    "SAML"
                ],
                answer: 0,
                explanation: "Key stretching intentionally increases the computational cost of hashing, turning a brute-force attack from taking days to centuries."
            },
            {
                question: "What is the primary danger of a 'False Negative' in a biometric authentication system?",
                options: [
                    "A legitimate user is repeatedly locked out.",
                    "The system requires recalibration of the retina scanner.",
                    "An unauthorized imposter is successfully granted access.",
                    "The user's biometric data is leaked to a third party."
                ],
                answer: 2,
                explanation: "A false negative (often confusingly described in medical terms vs security terms, but clearly defined in the materials as accepting an imposter) means the strict barrier failed to block a threat."
            },
            {
                question: "Which XML-based standard allows secure web domains to exchange user authentication data, enabling a user to log into an independent service using their centralized Microsoft or Google account?",
                options: [
                    "RADIUS",
                    "Kerberos",
                    "TACACS+",
                    "SAML"
                ],
                answer: 3,
                explanation: "SAML (Security Assertion Markup Language) is the industry-standard XML architecture for federated web authentication."
            },
            {
                question: "Which authentication factor involves analyzing the unique rhythm and timing of how an individual types on their keyboard?",
                options: [
                    "Knowledge Factor",
                    "Behavioral Attribute Factor",
                    "Physiological Biometrics",
                    "Possession Factor"
                ],
                answer: 1,
                explanation: "Keystroke dynamics monitor “something you do” (behavior), rather than physical bodily traits or secret knowledge."
            }
        ]
    },
    {
        title: "Networking Threats and Defenses",
        blocks: [
            {
                header: "OSI Model Review",
                html: `
                    <p>The OSI model strictly separates networking into seven layers with specific protocols and logical addressing data (Headers) wrapped sequentially around the core payload (Encapsulation).</p>
                    <ul>
                        <li><span class="highlight-term">Layer 4 (Transport):</span> Addresses packets using <strong>Port Numbers</strong> (identifying correct applications).</li>
                        <li><span class="highlight-term">Layer 3 (Network):</span> Addresses packets using <strong>IP Addresses</strong> (processed by Routers).</li>
                        <li><span class="highlight-term">Layer 2 (Data Link):</span> Addresses physical hardware using <strong>MAC Addresses</strong> (processed by Switches).</li>
                    </ul>
                `
            },
            {
                header: "Network Interception & App Layer Attacks",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Man-in-the-Middle (MITM) & Session Replay</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p><strong>MITM:</strong> An attacker intercepts traffic between two parties. They must decrypt it to eavesdrop (passive) or mathematically alter it (active).</p>
                                <p><strong>Session Replay:</strong> Intercepting and stealing an active user's <span class="highlight-danger">Session ID</span>. The attacker forcibly injects the copied ID into their own HTTP requests, allowing the attacker's browser to impersonate the user fully without ever needing a username or password.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Man-in-the-Browser (MITB)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>MITB:</strong> The attacker tricks the user into installing a malicious Trojan browser extension. The extension waits dormant until the user navigates to a target, like a bank.</p>
                                <p>When the user clicks submit, the extension instantly intercepts the clean data, alters it (changing the wire transfer account routing number), and natively sends the altered data to the bank. It is incredibly dangerous because it occurs entirely inside the trusted browser, bypassing all local AV or network traffic SSL/TLS scanners.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Distributed Denial of Service (DDoS)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>An overwhelming flood of bogus network requests designed to crash a server. It is "Distributed" because it utilizes thousands of infected zombie endpoints (Botnets). The owners of the endpoints are completely unaware their hardware is participating in the attack.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Layer 2 and DNS Attacks",
                html: `
                    <h4>Layer 2 Attacks (Switching & MAC)</h4>
                    <p>Ethernet switches rely heavily on hardware MAC address tables to route traffic securely.</p>
                    <ul>
                        <li><strong>ARP Poisoning:</strong> ARP translates IP addresses to MAC addresses. Attackers send spoofed ARP replies forcing the victim machine to associate the attacker's MAC address with a trusted IP (like the default gateway router).</li>
                        <li><strong>MAC Cloning:</strong> Spoofing a legitimate MAC address to hijack an active switch port session.</li>
                        <li><strong>MAC Flooding:</strong> Flooding the switch's CAM memory table with thousands of fake MAC addresses. The overloaded switch drops its security protocols and enters <span class="highlight-danger">fail-open mode</span>, meaning it acts as a primitive hub and blindly broadcasts all private communications to every port (allowing the attacker to sniff everything).</li>
                    </ul>

                    <h4>DNS Attacks</h4>
                    <ul>
                        <li><strong>DNS Poisoning:</strong> Modifying the hidden local ` + "`hosts`" + ` file on a targeted computer to redirect valid URLs to malicious IP addresses.</li>
                        <li><strong>DNS Hijacking:</strong> Exploiting a software vulnerability on a public authoritative DNS server itself. The corrupted DNS server then recursively forces millions of authentic internet DNS servers to locally cache and distribute the fraudulent IP entries globally.</li>
                    </ul>
                `
            },
            {
                header: "Physical Security Controls",
                html: `
                    <p>Physical security is paramount because physical access almost always bypasses digital network logical firewalls.</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Security Layer</th>
                                    <th>Implementation Examples</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>External Perimeter</strong></td>
                                    <td>Industrial Camouflage (hiding data centers in bland buildings), physical barriers, fences, CCTV, and thermal sensors.</td>
                                </tr>
                                <tr>
                                    <td><strong>Internal Controls</strong></td>
                                    <td>Electronic RFID locks, Smart Locks, and <span class="highlight-term">Mantraps</span> (an architectural air gap with two interlocking doors to definitively separate nonsecure and secure areas).</td>
                                </tr>
                                <tr>
                                    <td><strong>Infrastructure Protection</strong></td>
                                    <td>Protected Cable Distribution (welded conduits or vibration-sensing active fiber optic wires to detect physical wiretapping).</td>
                                </tr>
                                <tr>
                                    <td><strong>Fire Suppression</strong></td>
                                    <td>Data centers CANNOT use water. They require FM-200 clean chemical agents that extinguish fires rapidly by chemically isolating oxygen without destroying the computer hardware.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="callout warning">
                        <strong>Limitations:</strong>
                        <p>Most basic physical security mechanisms (locks, cameras) are only designed to <em>deter and delay</em> casual attackers long enough for a security response team to arrive. They cannot physically stop highly determined, well-equipped opponents indefinitely.</p>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "Which dangerous Layer 2 attack involves overwhelming an Ethernet switch's memory table with thousands of spoofed hardware addresses, causing the switch to enter a 'fail-open' mode where it broadcasts all private network packets to every connected port?",
                options: [
                    "DNS Poisoning",
                    "ARP Poisoning",
                    "MAC Flooding",
                    "Session Replay"
                ],
                answer: 2,
                explanation: "MAC Flooding deliberately overwhelms the switch's internal MAC-to-Port table. To prevent network collapse, the switch defaults to broadcasting all frames like a legacy hub, facilitating packet sniffing."
            },
            {
                question: "Which of the following describes an attack where an installed malicious browser extension stays dormant until the user visits a specific banking portal, then silently intercepts and alters the submitted transaction data entirely inside the victim's browser?",
                options: [
                    "Man-in-the-Middle (passive)",
                    "Man-in-the-Browser (MITB)",
                    "DNS Hijacking",
                    "Distributed Denial of Service"
                ],
                answer: 1,
                explanation: "MITB attacks are highly stealthy because modification occurs locally inside the browser memory before the data is encrypted via TLS/HTTPS, rendering network monitors blind to it."
            },
            {
                question: "Which architectural security mechanism is designed to prevent 'tailgating' by utilizing an interlocking double-door system that effectively creates a quarantined air gap between a public area and a secure data center?",
                options: [
                    "Protected Cable Distribution",
                    "Industrial Camouflage",
                    "Mantrap",
                    "Clean Agent Fire Suppression"
                ],
                answer: 2,
                explanation: "A Mantrap ensures that only one authenticated individual can pass through the physical security threshold at a time by enforcing strict dual-door interlocking."
            },
            {
                question: "Which protocol maps a logical Layer 3 IP address to a physical Layer 2 MAC address, and is vulnerable to 'poisoning' attacks where an attacker spoofs the physical machine identity?",
                options: [
                    "SAML",
                    "ARP",
                    "HTTP",
                    "DNS"
                ],
                answer: 1,
                explanation: "The Address Resolution Protocol (ARP) translates IP addresses to MAC addresses. ARP Poisoning feeds fake physical addresses to local routing tables."
            },
            {
                question: "Why do enterprise data centers utilize highly specialized, expensive 'clean agent' or dry chemical fire suppression systems instead of standard wet-pipe water sprinklers?",
                options: [
                    "Clean agents provide authentication.",
                    "Water causes catastrophic, unrecoverable short circuits to dense computational server racks.",
                    "Clean agents are required to stop Layer 2 ARP attacks.",
                    "Water violates the AAA access framework."
                ],
                answer: 1,
                explanation: "Water destroys electronic equipment immediately. Clean agents suppress fires chemically without causing short circuits or leaving residue."
            }
        ]
    },
    {
        title: "Network Security Framework",
        blocks: [
            {
                header: "Firewall Architectures",
                html: `
                    <p>Modern network security utilizes a layered approach of switches, routers, and dedicated security appliances. The core of this defense is the firewall, which performs bidirectional packet inspection.</p>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Firewall Type</th>
                                    <th>Mechanism & Function</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Stateful Firewall</strong></td>
                                    <td>Keeps a strict record (state table) of established connections. It blocks incoming packets if the internal endpoint did NOT previously make an explicit request.</td>
                                </tr>
                                <tr>
                                    <td><strong>Stateless Firewall</strong></td>
                                    <td>Evaluates packets purely against static ACL rules without memory of the connection sequence.</td>
                                </tr>
                                <tr>
                                    <td><strong>WAF (Web App Firewall)</strong></td>
                                    <td>Specialized firewall focused on HTTP traffic to block application layer attacks like Cross-Site Scripting (XSS) and SQL Injections.</td>
                                </tr>
                                <tr>
                                    <td><strong>NAT Gateway</strong></td>
                                    <td>Network Address Translation replaces the private internal IP address with a public IP on outbound packets, effectively hiding the internal topography.</td>
                                </tr>
                                <tr>
                                    <td><strong>NGFW (Next-Gen Firewall)</strong></td>
                                    <td>Utilizes computationally heavy Deep Packet Inspection (DPI) to examine actual application payloads for embedded malware.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Proxies and Deception Instruments",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Forward & Reverse Proxy Servers</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p><strong>Forward Proxies</strong> intercept internal user requests heading out to the internet. They cache content (saving bandwidth) and fetch external files entirely under the proxy's IP address, keeping the internal user hidden.</p>
                                <p><strong>Reverse Proxies</strong> sit in front of web servers and intercept public internet traffic heading inward, shielding the backend servers from direct exposure.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Honeypots & Sinkholes (Deception)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Deception instruments misdirect threat actors away from critical assets.</p>
                                <p><strong>Honeypots:</strong> Decoy servers deliberately left vulnerable. Security teams study the attackers interacting with 'Honey files' (fake data) in a High-Interaction Honeypot.</p>
                                <p><strong>DNS Sinkhole:</strong> A defense against DDoS attacks that actively alters poisoned DNS requests to point malicious traffic toward a firewall with a strict "Drop All" rule, acting as a black hole.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Intrusion Detection and Prevention (IDS/IPS)",
                html: `
                    <p>IDS raises alarms; IPS actively blocks traffic. A <span class="highlight-term">Passive NIDS</span> connects to a switch port to receive copied traffic (cannot block, but cannot break the network). An <span class="highlight-danger">Inline NIPS</span> sits directly in the data path (can actively block exploits, but introduces a single point of failure).</p>
                    
                    <h4>Detection Methodologies</h4>
                    <ul>
                        <li><strong>Signature-based:</strong> Scans against a database of known threat hashes (like Antivirus).</li>
                        <li><strong>Anomaly-based:</strong> Establishes a mathematical baseline of 'normal' traffic. Alarms trigger if traffic deviates significantly.</li>
                        <li><strong>Behavior-based:</strong> Adapts and analyzes processes (e.g., throwing a warning if Microsoft OneDrive detects 500 files being deleted simultaneously).</li>
                        <li><strong>Heuristic-based:</strong> Experience-driven logic asking "Will this action do harm?" (e.g., immediately blocking an endpoint scanning 1,000 internal network ports).</li>
                    </ul>
                    <div class="callout warning">
                        <strong>The Crypto Blind Spot:</strong>
                        <p>Neither NIDS, NIPS, nor NGFW can inspect traffic payload payloads deeply if the traffic is fully encrypted using TLS (unless the appliance posesses the enterprise decryption keys).</p>
                    </div>
                `
            },
            {
                header: "VPNs and Data Loss Prevention (DLP)",
                html: `
                    <p>A Virtual Private Network (VPN) encrypts all data transmitted over an unsecured public network. Tunnels determine the routing:</p>
                    <ul>
                        <li><strong>Full Tunnel:</strong> All traffic, business or personal, routes through the secure corporate concentrator.</li>
                        <li><strong>Split Tunnel:</strong> Preserves bandwidth by routing only business subnet traffic through the VPN, allowing personal internet surfing to exit locally.</li>
                    </ul>

                    <h4>Data Loss Prevention (DLP)</h4>
                    <p>DLP agents monitor data in-transit, at-rest, and in-use to prevent employees from mishandling confidential data (e.g., emailing source code to personal accounts, or copying credit card files to USBs).</p>
                    <p>When used in dev/test environments, DLP relies on <strong style="color:var(--accent-purple)">Tokenization</strong> to obfuscate sensitive production data into random strings of characters, mapped securely in a token vault.</p>
                `
            }
        ],
        quiz: [
            {
                question: "Which firewall technology specifically maintains an active memory table of outgoing connection requests and explicitly blocks all inbound traffic unless it directly corresponds to a previously initiated outbound communication?",
                options: [
                    "Stateless Firewall",
                    "Web Application Firewall (WAF)",
                    "Stateful Firewall",
                    "Proxy Server"
                ],
                answer: 2,
                explanation: "Stateful firewalls track the 'state' of a connection. If an internal user didn't ask for the packet, the inbound packet is denied at the edge."
            },
            {
                question: "Which Intrusion Detection System configuration involves passively connecting the appliance to a switch mirroring port, meaning it can only issue alarms and CANNOT actively block or disrupt malicious network traffic?",
                options: [
                    "Inline NIPS",
                    "Passive NIDS",
                    "Heuristic Blocking",
                    "Stateful Deep Packet Inspection"
                ],
                answer: 1,
                explanation: "A Passive NIDS sits out of the direct traffic flow and analyzes copied frames. Because it does not route the actual traffic, it cannot drop the malicious packets natively."
            },
            {
                question: "To conserve expensive corporate headquarters internet bandwidth, an administrator configures remote employee laptops so that only internal corporate database traffic routes through the encrypted VPN, while their personal YouTube video traffic routes directly out their local ISP connection. What is this configuration called?",
                options: [
                    "Split Tunnel",
                    "Full Tunnel",
                    "IPsec Transport Mode",
                    "NAT Gateway Routing"
                ],
                answer: 0,
                explanation: "Split tunneling intelligently separates traffic based on destination IP space, keeping non-business high-bandwidth traffic off the corporate VPN concentrator."
            },
            {
                question: "A security analyst is reviewing a technology that uses 'honey files' containing fake internal corporate financials designed to track attacker movements on an intentionally vulnerable server. What deception instrument is being used?",
                options: [
                    "DNS Sinkhole",
                    "High-Interaction Honeypot",
                    "NAT Gateway",
                    "Data Loss Prevention Agent"
                ],
                answer: 1,
                explanation: "High-Interaction honeypots are configured with realistic OS environments and fake data designed specifically to trap and study sophisticated threat actors."
            },
            {
                question: "Which Data Loss Prevention (DLP) technique replaces highly sensitive 16-digit credit card numbers with mathematically random character strings before allowing software developers to use the database for testing?",
                options: [
                    "Tokenization",
                    "SSL Stripping",
                    "Key Stretching",
                    "IP Spoofing"
                ],
                answer: 0,
                explanation: "Tokenization completely obfuscates sensitive values by swapping them out for benign reference tokens, completely neutralizing the risk of a developer leaking a database during testing."
            }
        ]
    },
    {
        title: "Wireless Network Security",
        blocks: [
            {
                header: "WLAN Architectures & The Blurred Edge",
                html: `
                    <p>Wireless Local Area Networks (WLANs) utilize the IEEE 802.11 standards. The proliferation of Access Points (APs) has fundamentally transformed enterprise security boundaries from a solid, wall-defined <strong>Hard Edge</strong> to a highly vulnerable <strong>Blurred Edge</strong> via signal bleed outside the physical perimeter.</p>

                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Access Point Category</th>
                                    <th>Architecture Notes</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Standalone (Fat) AP</strong></td>
                                    <td>Autonomous AP handling all encryption, auth, and logic locally. Extremely difficult to scale in massive enterprises.</td>
                                </tr>
                                <tr>
                                    <td><strong>Controller (Thin) AP</strong></td>
                                    <td>Lightweight hardware completely slaved to a centralized Wireless LAN Controller (WLC). Ensures uniform security configs and rapid user handoffs between zones.</td>
                                </tr>
                                <tr>
                                    <td><strong>Captive Portal AP</strong></td>
                                    <td>Diverts unauthenticated HTTP traffic to a forced landing page (ToS agreements, guest passwords) commonly used in airports and hotels.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "WLAN Attacks",
                html: `
                    <ul>
                        <li><span class="highlight-danger">Rogue Access Point:</span> An unauthorized device covertly plugged directly into the corporate LAN (often behind the firewall), completely bypassing wired security ACLs.</li>
                        <li><span class="highlight-term">Evil Twin:</span> An attacker-controlled AP broadcasting identical SSIDs (network names) to authorized hardware, designed to hijack connecting clients.</li>
                    </ul>

                    <h4>Wireless Denial of Service (DoS)</h4>
                    <p>Attackers can utilize brute-force RF Jamming interference, or precision logical attacks:</p>
                    <ul>
                        <li><strong>Disassociation Attack:</strong> Attacker repeatedly spoofs the client's MAC address and endlessly broadcasts forged 'disconnect' management frames to the AP, indefinitely kicking the user offline.</li>
                        <li><strong>Duration Field Manipulation:</strong> Attacker hijacks the Request-to-Send (RTS/CTS) protocol, broadcasting maximum medium-reservation timers and freezing out all other legitimate RF transmissions.</li>
                    </ul>
                `
            },
            {
                header: "Legacy Vulnerabilities (WEP, WPA, WPS)",
                html: `
                    <p>Historical protocols generated significant vulnerabilities due to cryptographic structural failures.</p>
                    
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>WEP (Wired Equivalent Privacy) Core Failure</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p>WEP utilized a shared secret key concatenated with an <span class="highlight-danger">Initialization Vector (IV)</span> to encrypt data packets. The critical flaw was that WEP's IV was drastically too short (only 24-bits). Under high traffic loads, a busy AP frequently repeats the same IV packets in the airline. Attackers easily capture these collisions and decipher the core shared secret key in minutes.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>WPS (Wi-Fi Protected Setup)</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Designed to help non-technical users connect devices by typing an 8-digit PIN printed on the router sticker. Its architectural failure is the lack of a mandatory failed-attempt lockout limit. Attackers can run automated rapid brute-force attacks against the PIN perpetually until it cracks.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>MAC Address Filtering Flaws</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p>Administrators block devices based on hardware MAC addresses. The flaw is that hardware frames initiate in plaintext over the airwaves. An attacker can passively sniff the air, identify an authorized MAC address, spoof it identically on their local adapter, and immediately bypass the router's filter.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                header: "Modern Paradigms: WPA2, WPA3, and Architecture",
                html: `
                    <p>Modern standards solve many foundational cryptographic problems via strict backend authentication mechanisms and MITM mitigation.</p>
                    
                    <div class="callout warning">
                        <strong>WPA2 Enterprise Mode & 802.1X (EAP)</strong>
                        <p>Enterprise mode never relies on a single shared passphrase. Instead, it utilizes the <strong>Extensible Authentication Protocol (EAP)</strong>. A networking device (Authenticator) completely blocks traffic to/from a client (Supplicant) until specialized credentials cross-verify against a hardcore backend Authentication Server.</p>
                    </div>

                    <p>WPA3 introduces <strong style="color:var(--accent-purple)">Simultaneous Authentication of Equals (SAE)</strong> for impenetrable handshake processes, dropping weak mathematical vulnerabilities. WPA3 also forces unique individualized encryption connections between clients and public APs (preventing attackers on a 'Starbucks Local AP' from sniffing other patrons' web traffic).</p>

                    <h4>Physical Defense Configuration</h4>
                    <p>Network engineers maintain security by placing APs deep within the physical floorplan (to minimize RF bleed into parking lots), deliberately throttling broadcast transmit strength, and masking the Service Set Identifier (SSID) so as to not reveal manufacturer defaults (e.g. changing "Cisco_Default" to a random string).</p>
                `
            }
        ],
        quiz: [
            {
                question: "Which cryptographic failure led to the total collapse of the WEP wireless security standard?",
                options: [
                    "A painfully short 24-bit Initialization Vector (IV) that predictably repeated under heavy network traffic, allowing statistical decryption of the master key.",
                    "The failure of WLC controllers to synchronize EAP suppression.",
                    "The vulnerability of the WPS 8-digit PIN code to infinite brute forcing.",
                    "An internal flaw inside the Extensible Authentication Protocol (EAP)."
                ],
                answer: 0,
                explanation: "The fatally short 24-bit Initialization Vector in WEP mathematically guaranteed that the cipher seed values would recycle frequently on busy access points, granting attackers enough data to crack the shared keys."
            },
            {
                question: "Which wireless attack explicitly spoofs an authorized client's MAC address to relentlessly flood the Access Point with forged management disconnect frames, keeping the victim permanently offline?",
                options: [
                    "Rogue AP deployment",
                    "Disassociation Attack",
                    "Captive Portal Hijacking",
                    "MAC Router Cloning"
                ],
                answer: 1,
                explanation: "In a disassociation attack, the attacker assumes the identity of a device to craft explicit layer-2 instructions that force the AP to drop the established connection with the real user."
            },
            {
                question: "An attacker plugs their own consumer wireless router directly into an open ethernet port in the corporate conference room, exposing the internal network logically without tripping the perimeter firewall. What type of attack is this?",
                options: [
                    "DNS Sinkholing",
                    "Rogue Access Point",
                    "Evil Twin",
                    "Duration Field Sabotage"
                ],
                answer: 1,
                explanation: "A rogue access point is unauthorized hardware physically connected behind the enterprise edge routers, presenting a massive, unsecured back-door right into the subnet."
            },
            {
                question: "When deploying WPA2 Enterprise Edition, what foundational network framework operates structurally between a Client Supplicant, an AP Authenticator, and a Backend Authentication Server to validate massive scale corporate credentials?",
                options: [
                    "Extensible Authentication Protocol (EAP)",
                    "Captive Portal Initialization System",
                    "Simultaneous Authentication of Equals (SAE)",
                    "Wi-Fi Protected Setup (WPS)"
                ],
                answer: 0,
                explanation: "EAP is the robust authentication framework heavily utilized by protocols like 802.1X/WPA2-Enterprise to ensure endpoints never touch the core LAN until fully authorized against a backend server."
            },
            {
                question: "A network engineer wants to logically filter what devices can attach to a basic Wireless AP. Why is implementing 'MAC Address Filtering' an architecturally weak and easily bypassed security control?",
                options: [
                    "Because modern Operating Systems randomize MAC addresses every five seconds.",
                    "Because MAC Filtering blocks the EAP protocol.",
                    "Because hardware MAC addresses are transmitted in cleartext over the airwaves, allowing an attacker to passively sniff and easily maliciously duplicate a highly-trusted MAC on their own machine.",
                    "Because MAC Filtering triggers an ARP Poison protocol."
                ],
                answer: 2,
                explanation: "Since MAC addresses occur before top-level encryption envelopes apply, they fly through the air unencrypted. Simple packet capture devices allow an attacker to read what MACs are allowed on the ACL, spoof them, and bypass the block list instantly."
            }
        ]
    },
    {
        title: "Incident Response and Security Policies",
        blocks: [
            {
                header: "Access Control Mechanics & Schemes",
                html: `
                    <p>Access control architectures govern the lifecycle of identity and permissions:</p>
                    <ul>
                        <li><span class="highlight-term">Identification:</span> Claiming who you are (Username).</li>
                        <li><span class="highlight-term">Authentication:</span> Proving the claim (Password or Fingerprint).</li>
                        <li><span class="highlight-term">Authorization:</span> Granting specific permissions.</li>
                        <li><span class="highlight-term">Accounting:</span> Auditing and activity logs to ensure responsibility.</li>
                    </ul>

                    <h4>Access Control Schemes</h4>
                    <div class="data-table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Scheme</th>
                                    <th>Description & Restrictiveness</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>DAC (Discretionary)</strong></td>
                                    <td><strong>Least Restrictive:</strong> The creator/owner of a file decides who has access. High risk of malware inheriting the user's total control.</td>
                                </tr>
                                <tr>
                                    <td><strong>MAC (Mandatory)</strong></td>
                                    <td><strong>Most Restrictive:</strong> Handled entirely by Data Custodians. Uses strict hierarchical Clearance Levels (e.g., Top Secret) and Categories to block unwarranted access regardless of what the user wants.</td>
                                </tr>
                                <tr>
                                    <td><strong>RBAC (Role-Based)</strong></td>
                                    <td><strong>Corporate Standard:</strong> Permissions are assigned to static job roles (e.g., "SysAdmin"), and users are placed into those roles. Best for scalability.</td>
                                </tr>
                                <tr>
                                    <td><strong>ABAC (Attribute-Based)</strong></td>
                                    <td><strong>Most Flexible:</strong> Combines User attributes, File attributes, and Environmental attributes (time of day, location) dynamically.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                header: "Incident Response Plan (IRP) vs Continuity",
                html: `
                    <p>While an <span class="highlight-danger">Incident Response Plan (IRP)</span> focuses specifically on containing and eradicating security breaches, a <strong style="color:var(--accent-purple)">Business Continuity Plan (BCP)</strong> is designed to keep mission-essential enterprise operations running during ANY severe disruption (e.g., renting an emergency alternative office space during a flood).</p>

                    <div class="callout warning">
                        <strong>The 6 Phases of Incident Response (NIST Standard):</strong>
                        <ol>
                            <li><strong>Preparation:</strong> The ALWAYS first step. Preparing tools, staff, and policies before anything happens.</li>
                            <li><strong>Identification:</strong> Determining a breach has genuinely occurred.</li>
                            <li><strong>Containment:</strong> Isolating affected subnets immediately to stop lateral network spread.</li>
                            <li><strong>Eradication:</strong> Fixing the root cause (closing vulnerabilities, wiping malware).</li>
                            <li><strong>Recovery:</strong> Restoring the systems safely to active production.</li>
                            <li><strong>Lessons Learned:</strong> Post-mortem documentation and continuous improvement tuning.</li>
                        </ol>
                    </div>
                `
            },
            {
                header: "Redundancy & Hardware Fault Tolerance",
                html: `
                    <p>Hardware tolerance strictly revolves around reducing the Mean Time To Recovery (MTTR) by utilizing duplicative systems.</p>
                    <ul>
                        <li><strong>Server Clustering:</strong> <span class="highlight-term">Symmetric Clustering</span> utilizes all servers simultaneously, taking the load if one dies. <span class="highlight-term">Asymmetric Clustering</span> leaves a heavy standby server completely idle until a failure triggers it.</li>
                        <li><strong>Site Redundancy:</strong> 
                            <ul>
                                <li><em>Hot Site:</em> Fully mirrored, live data. Instant cutover. Exceptionally expensive.</li>
                                <li><em>Warm Site:</em> Hardware installed, but NO active data synchronization. Takes days.</li>
                                <li><em>Cold Site:</em> Literally an empty room with power and A/C. Takes weeks to install hardware.</li>
                            </ul>
                        </li>
                    </ul>
                `
            },
            {
                header: "Security Personnel Policies",
                html: `
                    <div class="accordion">
                        <div class="accordion-header active" onclick="toggleAccordion(this)">
                            <span>Separation of Duties & Least Privilege</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body open">
                            <div class="accordion-content">
                                <p><strong>Separation of Duties:</strong> Architecurally requires more than one person to complete a highly critical task, completely preventing unilateral fraud (e.g. requiring two different managers to sign off on a wire transfer).</p>
                                <p><strong>Least Privilege (Need-to-Know):</strong> Users are granted the absolute bare minimum access required to execute their job and nothing more, reducing the blast radius if an account is compromised.</p>
                            </div>
                        </div>
                    </div>

                    <div class="accordion">
                        <div class="accordion-header" onclick="toggleAccordion(this)">
                            <span>Auditing Policies</span>
                            <span class="accordion-arrow">▼</span>
                        </div>
                        <div class="accordion-body">
                            <div class="accordion-content">
                                <p><strong>Job Rotation:</strong> Moving employees across different roles periodically to ensure nobody maintains a permanent unmonitored stranglehold on a localized security process.</p>
                                <p><strong>Mandatory Vacation:</strong> Forcing an employee to take two weeks off consecutively, allowing external auditors to review their logs to uncover hidden fraudulent "cover-ups".</p>
                                <p><strong>Acceptable Use Policy (AUP):</strong> The binding legal contract defining prohibited actions (like illegal Torrents) on enterprise hardware.</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: "During an active cyber breach, the rapid-response team physically unplugs the network cables of the infected database servers to prevent the malware from spreading horizontally to the payroll servers. Which Incident Response phase is this?",
                options: [
                    "Preparation",
                    "Containment",
                    "Eradication",
                    "Recovery"
                ],
                answer: 1,
                explanation: "Isolating compromised systems from the healthy network is the textbook definition of Containment. Eradication comes later when you actually wipe the malware off those isolated drives."
            },
            {
                question: "Which personnel security policy explicitly requires that highly sensitive transactions be split apart and authorized by at least two completely different employees to prevent unilateral fraud?",
                options: [
                    "Job Rotation",
                    "Mandatory Vacation",
                    "Separation of Duties",
                    "Least Privilege"
                ],
                answer: 2,
                explanation: "Separation of Duties mechanically prevents one individual from completing a critical process end-to-end, serving as a hard barrier against internal fraud."
            },
            {
                question: "An enterprise disaster recovery policy mandates the lease of an entirely empty building across the country equipped only with industrial air conditioning and electrical power. In the event of a disaster, the company will ship fully configured server racks to this building. What type of recovery site is this?",
                options: [
                    "Hot Site",
                    "Cold Site",
                    "Warm Site",
                    "Asymmetric Clustering Site"
                ],
                answer: 1,
                explanation: "A Cold Site provides only the raw architectural facility (space, power, cooling) with absolutely no computing equipment pre-installed."
            },
            {
                question: "Which highly restrictive Access Control Scheme strips all security discretion away from the end user, instead forcing a Data Custodian to manage access via strict hierarchical classifications like 'Top Secret' or 'Confidential'?",
                options: [
                    "Discretionary Access Control (DAC)",
                    "Role-Based Access Control (RBAC)",
                    "Attribute-Based Access Control (ABAC)",
                    "Mandatory Access Control (MAC)"
                ],
                answer: 3,
                explanation: "MAC (Mandatory Access Control) is fundamentally driven by locked security clearance labels. Users cannot alter the permissions of files, even if they created them."
            },
            {
                question: "Which of the following describes the core distinction between an Incident Response Plan (IRP) and a Business Continuity Plan (BCP)?",
                options: [
                    "An IRP governs natural disasters, while a BCP targets malware.",
                    "An IRP reacts specifically to acute security breaches, while a BCP defines how to keep essential corporate operations running during ANY major disruption.",
                    "An IRP is an IT document, while a BCP is solely an HR document concerning employee compensation.",
                    "An IRP requires a cold site, while a BCP requires a hot site."
                ],
                answer: 1,
                explanation: "The IRP dictates how to 'stop the bleeding' from a cyber attack, whereas the BCP dictates how to continue servicing customers/manufacturing despite the chaos of the disruption."
            }
        ]
    },
    {
        title: "Final Exam Simulator",
        blocks: [
            {
                header: "The Ultimate DACS Cybersecurity Gauntlet",
                html: `
                    <p>You have systematically powered through 13 deep-dive technical modules. You have conquered Cryptography, dissected Layer 2 switching failures, mitigated Application Memory leaks, and architected Incident Response paradigms.</p>
                    <p>Now, you face the <span class="highlight-term">Final Exam Simulator</span>. This is a curated barrage of the trickiest, highest-yield questions reverse-engineered to shatter common misconceptions.</p>
                    <div class="callout warning">
                        <strong>Before you proceed — Remind yourself of the "Cheat Code" Traps:</strong>
                        <ul>
                            <li><strong>XSS vs CSRF:</strong> XSS is injecting JavaScript into a page. CSRF forces a victim's active browser session to submit forged requests.</li>
                            <li><strong>Buffer Overflow vs Memory Leak:</strong> Overflow aggressively writes outside boundaries. Leak lazily fails to free used memory, leading to starvation.</li>
                            <li><strong>Symmetric vs Asymmetric:</strong> Symmetric is insanely FAST (used for bulk data). Asymmetric enables key exchange without sharing secrets natively, but is incredibly SLOW.</li>
                            <li><strong>Vulnerability vs Vector vs Exploit:</strong> Vulnerability is the WEAKNESS. Vector is the PATH IN. Exploit is the CODE used after you get in.</li>
                        </ul>
                    </div>
                    <p>Good luck. If you pass this, you are ready for anything.</p>
                `
            }
        ],
        quiz: [
            {
                question: "An attacker exploits a software flaw by writing a payload that vastly exceeds the physical memory allocation boundaries set by the developer, causing the application to crash or execute the rogue payload. What attack is this?",
                options: [
                    "Integer Overflow",
                    "Memory Leak",
                    "Cross-Site Scripting (XSS)",
                    "Buffer Overflow"
                ],
                answer: 3,
                explanation: "Writing completely outside the bounds of allocated memory is the definition of a Buffer Overflow. (A Memory Leak is failing to free memory, not writing past bounds.)"
            },
            {
                question: "When observing network security architectures, what is the fundamental functional difference between a Network Intrusion Detection System (NIDS) and a Network Intrusion Prevention System (NIPS)?",
                options: [
                    "NIDS only blocks Layer 2 attacks; NIPS blocks Layer 3.",
                    "NIDS operates inline; NIPS operates passively.",
                    "NIDS passively monitors traffic and triggers alerts; NIPS sits inline within the traffic flow and actively drops malicious packets.",
                    "NIDS can parse encrypted TLS traffic; NIPS cannot."
                ],
                answer: 2,
                explanation: "DETECTION (IDS) can only watch and scream. PREVENTION (IPS) has the immediate power to actively kill the connection natively because it routes the data."
            },
            {
                question: "A threat actor utilizes an automated tool that takes a single highly-popular compromised password ('Winter2026!') and attempts to log into thousands of uniquely different employee accounts. What specific attack is this?",
                options: [
                    "Brute Force",
                    "Password Spraying",
                    "Credential Stuffing",
                    "Rainbow Table Attack"
                ],
                answer: 1,
                explanation: "Password Spraying flips the standard attack upside down: instead of trying thousands of passwords on ONE user (which triggers lockouts), it tries ONE password on THOUSANDS of users."
            },
            {
                question: "To prevent unauthorized Layer 2 attacks like MAC spoofing, an administrator heavily restricts how many MAC addresses can associate with a specific physical switch port. What is the fundamental danger of relying solely on MAC filtering?",
                options: [
                    "MAC filtering causes severe latency on fiber optic networks.",
                    "MAC addresses are violently randomized by the OS every minute.",
                    "MAC addresses are hardware-level and are transmitted completely unencrypted in cleartext over the air/wire, making them trivial to sniff and spoof.",
                    "MAC filtering interferes with DNSSEC routing tables."
                ],
                answer: 2,
                explanation: "MAC filtering provides an illusion of security. Because the frame headers must be readable before encryption occurs, an attacker simply sniffs a permitted MAC address and clones it to their own NIC card."
            },
            {
                question: "A company enforces a policy dictating that all network traffic must be encrypted via HTTPS/TLS at all times. A week later, the backend Security Operations Center notices their passive NIDS is reporting zero suspicious activity across the entire enterprise. Why?",
                options: [
                    "The Encryption completely annihilated all network vulnerabilities.",
                    "The NIDS lacks the decryption keys, meaning it is totally blind to the contents of the encrypted payloads.",
                    "The NIDS has entered a fail-open loop due to an ARP Poisoning attack.",
                    "The NIDS is using asymmetric clustering."
                ],
                answer: 1,
                explanation: "This is a classic trap: Encryption protects confidentiality, but it ALSO blinds your internal security tools if they don't have the keys. The attacks are likely still happening, the NIDS just can't read them anymore."
            },
            {
                question: "Which devastating malware type requires absolutely no user interaction (like clicking a file) and is structurally designed to autonomously self-replicate and spread horizontally across entire networks?",
                options: [
                    "Trojan Horse",
                    "Fileless Virus",
                    "Worm",
                    "Logic Bomb"
                ],
                answer: 2,
                explanation: "Worms are autonomous, self-replicating network engines. Traditional viruses require human intervention to execute."
            },
            {
                question: "An executive wants to securely send a highly sensitive contract to a partner entity over the internet. To guarantee absolute CONFIDENTIALITY, which cryptographic key MUST the executive use to encrypt the document?",
                options: [
                    "The Executive's Private Key",
                    "The Executive's Public Key",
                    "The Partner's Private Key",
                    "The Partner's Public Key"
                ],
                answer: 3,
                explanation: "To enforce Confidentiality in asymmetric encryption, you always encrypt the data using the RECIPIENT'S Public Key. That way, ONLY the recipient (who holds the only matching Private Key) can mathematically decode it."
            },
            {
                question: "Which highly stealthy threat relies on the victim intentionally installing an otherwise legitimate-looking capability, and then slumbers until the victim hits a banking portal to natively modify the clean data BEFORE TLS encryption happens?",
                options: [
                    "Cross-Site Request Forgery (CSRF)",
                    "Man-in-the-Browser (MITB)",
                    "Active DNS Hijacking",
                    "Ransomware"
                ],
                answer: 1,
                explanation: "MITB (Man-In-The-Browser) attacks operate locally via trojan browser extensions. Because they alter the data immediately inside the browser memory, the network blindly encrypts and sends the forged data."
            },
            {
                question: "A hospital's emergency response plan lists distinct protocols for managing an immediate ransomware outbreak, and entirely separate protocols for ensuring doctors can still admit trauma patients using paper ledgers while the systems are down. What two documents are in play?",
                options: [
                    "The Vulnerability Scan and the Penetration Test.",
                    "The Incident Response Plan (IRP) and the Business Continuity Plan (BCP).",
                    "The Acceptable Use Policy (AUP) and the Separation of Duties Policy.",
                    "Symmetric Clustering and the Disaster Recovery Plan (DRP)."
                ],
                answer: 1,
                explanation: "Fixing the ransomware is the realm of the IRP (Containment/Eradication). Using paper ledgers to keep the life-saving hospital business running is the realm of the BCP."
            },
            {
                question: "You see 'Kerckhoff's Principle' heavily pushed by senior cryptographers. What is its fundamental assertion regarding secure mathematical algorithms?",
                options: [
                    "An asymmetric algorithm is always faster than a symmetric algorithm.",
                    "Security through obscurity is valid as long as the source code is hidden.",
                    "True security must rely entirely on the absolute secrecy of the cryptographic KEY, strictly assuming that the attacker fully understands the underlying algorithm mechanics.",
                    "A 24-bit Initialization Vector is adequate for low-latency AP routing."
                ],
                answer: 2,
                explanation: "Kerckhoff's Principle demands that an encryption system must remain secure even if everything about the system (except the key) is public knowledge."
            }
        ]
    }
];
