const architectureData = [
    {
        title: 'HOST / ERP',
        detail:
            'HOST functions as the enterprise/ERP layer in the manufacturing architecture. It provides information and transactions that interact with the MES layer and supports the broader business and manufacturing process.'
    },
    {
        title: 'MES-MTOi',
        detail:
            'MES-MTOi acts as the manufacturing execution layer. It coordinates production order execution, product configuration, worksteps, BOM or article definition, production tracking, traceability, quality events, and production visibility.'
    },
    {
        title: 'PSM / StockObserver / AULA / AVAS',
        detail:
            'These connected applications support material movements, inventory visibility, warehouse activity, and shipping-related information. MES interacts with them as part of the broader production and logistics flow.'
    },
    {
        title: 'Machines / Workstations / QC / Printers / Scanners',
        detail:
            'These are the shop-floor execution resources and supporting systems used in production. Workstations, machines, QC systems, printers, and scanners record and support manufacturing operations and quality outcomes.'
    }
];

const moduleData = [
    {
        title: 'Order Control',
        tag: 'Production Execution',
        description:
            'This function supports production quantities, variant selection, revisions, configuration review, and production change management within the MES environment.',
        why: 'It gives production and support teams control over how work is executed and configured.'
    },
    {
        title: 'BOM / Articles',
        tag: 'Product Definition',
        description:
            'The MES stores product and part configuration used during manufacturing. This includes components, material relationships, revisions, and attributes such as weight and dimensions.',
        why: 'Accurate product definition is critical to production planning, material consumption, and traceability.'
    },
    {
        title: 'Worksteps / Routings',
        tag: 'Process Flow',
        description:
            'Worksteps define the manufacturing process used to produce a part, representing the sequence of operations or process steps through which a product moves.',
        why: 'They define how work flows through the plant and how operations are executed at each stage.'
    },
    {
        title: 'Progress Data',
        tag: 'Production History',
        description:
            'Progress Data captures material consumption, production status, timestamps, operator information, workstations, quantities, and related events recorded during manufacturing.',
        why: 'It provides the historical record used to investigate production quality, process problems, and traceability questions.'
    },
    {
        title: 'Traceability / Genealogy',
        tag: 'Root Cause Analysis',
        description:
            'This area links products, components, revisions, worksteps, equipment, users, timestamps, and quality results to the final manufactured output.',
        why: 'It supports product genealogy and enables investigation of defects or process issues.'
    },
    {
        title: 'Commissioning',
        tag: 'Manufacturing Execution',
        description:
            'Commissioning defines which parts need to be consumed or associated at certain points in the manufacturing flow, based on specific process and traceability needs.',
        why: 'It ensures the correct material and production data are captured when a manufacturing step occurs.'
    },
    {
        title: 'Workstations',
        tag: 'Resource Management',
        description:
            'Workstations represent production resources and locations. Configuration can define station activities, connected devices, resource rules, and what parts or operations can occur there.',
        why: 'This supports controlled production execution and ensures work is performed at the right resource.'
    },
    {
        title: 'Equipment Integration',
        tag: 'Machine / MES Communication',
        description:
            'This includes machine codes, equipment configuration, workstation relationships, callback functionality, and troubleshooting communication issues between manufacturing equipment and MES.',
        why: 'Reliable communication helps maintain production continuity and data accuracy.'
    },
    {
        title: 'Quality / Scrap',
        tag: 'Quality Management',
        description:
            'Quality configuration includes scrap codes, scrap reasons, quantities, and workstation or workstep-specific quality handling.',
        why: 'It links production events to quality investigation and supports defect analysis.'
    },
    {
        title: 'Labels',
        tag: 'Identification / Documentation',
        description:
            'Label configuration determines which label is attached to which part, when it is printed, how many copies are printed, and which printer is used.',
        why: 'This supports identification, documentation, and traceability across manufacturing and shipping operations.'
    },
    {
        title: 'Printers / Scanners',
        tag: 'Device Support',
        description:
            'The MES environment includes printers and barcode scanners associated with workstations, workcenters, and production processes.',
        why: 'These devices support production identification, labeling, and transaction capture.'
    },
    {
        title: 'WIP Monitoring',
        tag: 'Production Visibility',
        description:
            'WIP reporting helps identify parts stuck in process and supports investigation of process delays or incorrect production booking behavior.',
        why: 'This helps production teams focus on corrective action and keep flow moving.'
    },
    {
        title: 'System Parameters',
        tag: 'Configuration Management',
        description:
            'System parameters configure how new parts, machines, workstations, processes, devices, and production rules are supported within the MES environment.',
        why: 'This is a core part of adapting the system to new manufacturing requirements.'
    },
    {
        title: 'User and Role Management',
        tag: 'MES Access Management',
        description:
            'MES user and role-based access management controls which users are assigned to MES roles and which functions, permissions, and production activities they are authorized to perform within the MES environment.',
        why: 'Proper MES permissions help ensure users can perform required functions without unnecessary access to restricted production capabilities.'
    },
    {
        title: 'Data Administration',
        tag: 'Scheduled Operations',
        description:
            'This includes import/export scheduling, backup and restore support, and other MES data administration tasks needed to keep the application operating reliably.',
        why: 'Operational continuity and recovery depend on disciplined data administration.'
    },
    {
        title: 'Scrap & Production Minutes Reporting',
        tag: 'Production Reporting',
        description:
            'This shift-level reporting solution summarizes production quantity, scrap quantity, and production minutes by part number and production section using MES production data.',
        why: 'It gives production and QC teams an end-of-shift overview of manufacturing output, scrap, and section-level performance.'
    }
];

const flowData = [
    { title: 'HOST / ERP', detail: 'Production requirements, planning information, and enterprise context are sent into the manufacturing environment.' },
    { title: 'Production Order', detail: 'The order defines what should be produced, how much, and which variant or revision is expected.' },
    { title: 'MES-MTOi', detail: 'The MES applies the production configuration, manages execution, and tracks the status of the order.' },
    { title: 'Product / Variant / Revision', detail: 'The specific product definition and revision are established so production follows the correct configuration.' },
    { title: 'BOM / Components', detail: 'Materials and required components are identified and associated with the manufactured product.' },
    { title: 'Routing / Worksteps', detail: 'The process flow is defined as a sequence of manufacturing operations through which the product progresses.' },
    { title: 'Commissioning', detail: 'Required materials or components are validated and consumed according to the specific MES execution rules.' },
    { title: 'Workstation', detail: 'The work is assigned to the correct production resource and manufacturing location.' },
    { title: 'Machine / Operator', detail: 'Operations occur with the relevant equipment, workstations, and human interaction.' },
    { title: 'Production', detail: 'Manufacturing activity is performed according to the configured routing, process, and quality rules.' },
    { title: 'Quality Check', detail: 'Quality events and scrap decisions are recorded during or after production activities.' },
    { title: 'Progress Data', detail: 'Manufacturing status, quantities, timestamps, and event data are captured in the MES history.' },
    { title: 'Traceability', detail: 'The finished product can be traced back through components, steps, stations, equipment, revisions, and quality outcomes.' },
    { title: 'Label', detail: 'Labels can be printed according to configured rules and product requirements.' },
    { title: 'Warehouse / Shipping', detail: 'Completed material and finished goods move into inventory and shipping-related workflows.' },
    { title: 'AULA / AVAS', detail: 'Shipping and related logistics information continue through the broader manufacturing and distribution flow.' }
];

const caseData = [
    {
        title: 'WIP Investigation',
        summary: 'Stuck WIP → MES History → Production Investigation → Root Cause → Corrective Action',
        detail:
            'When WIP became stuck or remained in process longer than expected, I reviewed MES production history and work progression to identify where the process broke down and what corrective action was needed.'
    },
    {
        title: 'Double-Booking Detection',
        summary: 'Booking Control → Timer → Exception → SQL → Excel → Report → Investigation',
        detail:
            'I helped identify suspicious duplicate booking behavior by implementing a time-limit control and using reporting, SQL, and Excel analysis to review discrepancies between booked production and actual activity.'
    },
    {
        title: 'Production Downtime / Manual Recovery',
        summary: 'Machine/System Failure → Controlled Manual Process → Continue Production → Maintain Traceability → Investigate Quality if Required',
        detail:
            'When system or machine issues caused production disruption, I supported a controlled exception process that allowed production to continue while preserving traceability and enabling quality review when needed.'
    },
    {
        title: 'Scrap & Production Minutes Reporting',
        summary: 'Production → MES Data → Scrap Quantity → Production Minutes → Shift Summary → QC / Production Review',
        detail:
            'I created a shift-level reporting workflow that summarizes production and scrap activity by part number and production section, then updates automatically at the end of each shift while remaining configurable for new manufacturing information or exception handling.'
    }
];

const technologies = [
    'MES-MTOi',
    'SQL',
    'Excel',
    'Windows applications',
    '.ini configuration',
    'Machine/equipment integration',
    'Barcode scanners',
    'Label printers',
    'HOST / ERP integration',
    'PSM',
    'StockObserver',
    'AULA / AVAS',
    'QC systems',
    'Data import/export',
    'Reporting',
    'Production data analysis',
    'MES user management',
    'Role-based access control',
    'Shift reporting',
    'Scrap analysis'
];

function renderArchitecture() {
    const container = document.getElementById('architecture-list');
    if (!container) return;

    const infoPanel = document.getElementById('architecture-info');

    architectureData.forEach((item, index) => {
        const button = document.createElement('button');
        button.className = 'architecture-step' + (index === 0 ? ' active' : '');
        button.type = 'button';
        button.innerHTML = `<strong>${item.title}</strong>`;
        button.setAttribute('aria-label', `Show details for ${item.title}`);
        button.addEventListener('click', () => {
            document.querySelectorAll('.architecture-step').forEach((el) => el.classList.remove('active'));
            button.classList.add('active');
            if (infoPanel) {
                infoPanel.innerHTML = `<h3>${item.title}</h3><p>${item.detail}</p>`;
            }
        });
        container.appendChild(button);
    });
}

function renderModules() {
    const container = document.getElementById('module-grid');
    if (!container) return;

    moduleData.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'module-card';
        card.innerHTML = `
      <div class="module-meta">${item.tag}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <p><strong>Why it matters:</strong> ${item.why}</p>
    `;
        container.appendChild(card);
    });
}

function renderFlow() {
    const steps = document.getElementById('flow-steps');
    const info = document.getElementById('flow-info');
    if (!steps || !info) return;

    flowData.forEach((item, index) => {
        const button = document.createElement('button');
        button.className = 'flow-step' + (index === 0 ? ' active' : '');
        button.type = 'button';
        button.innerHTML = `<strong>${item.title}</strong>`;
        button.addEventListener('click', () => {
            document.querySelectorAll('.flow-step').forEach((el) => el.classList.remove('active'));
            button.classList.add('active');
            info.innerHTML = `<h3>${item.title}</h3><p>${item.detail}</p>`;
        });
        steps.appendChild(button);
    });
}

function renderCaseStudies() {
    const container = document.getElementById('case-grid');
    if (!container) return;

    caseData.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'case-card';
        card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <p>${item.detail}</p>
    `;
        container.appendChild(card);
    });
}

function renderTechTags() {
    const container = document.getElementById('technology-tags');
    if (!container) return;

    technologies.forEach((item) => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = item;
        container.appendChild(tag);
    });
}

renderArchitecture();
renderModules();
renderFlow();
renderCaseStudies();
renderTechTags();
