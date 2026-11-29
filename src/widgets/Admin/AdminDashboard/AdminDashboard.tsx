import { Container, Section } from "@/shared/primitives";
import './adminDashboard.scss';

function AdminDashboard(): React.JSX.Element {
  const adminDashboard = 'admin-dashboard'
  const stats = [
    { label: 'Active courses', value: '24', change: '+3 this month', tone: 'coral' },
    { label: 'Total learners', value: '1,284', change: '+12.8%', tone: 'violet' },
    { label: 'Course completion', value: '78%', change: '+5.2%', tone: 'teal' },
    { label: 'Pending reviews', value: '08', change: 'Needs attention', tone: 'gold' },
  ]
  const activity = [
    { initials: 'JM', name: 'Jordan Miller', action: 'completed “UI Design Essentials”', time: '12 min ago', tone: 'coral' },
    { initials: 'SC', name: 'Sam Chen', action: 'enrolled in “Product Strategy”', time: '48 min ago', tone: 'violet' },
    { initials: 'AR', name: 'Avery Ross', action: 'left a new course review', time: '2 hours ago', tone: 'teal' },
  ]

  return (
    <Section className={adminDashboard}>
      <Container className={`${adminDashboard}__container`}>
        <header className={`${adminDashboard}__welcome`}>
          <div className={`${adminDashboard}__welcome-copy`}>
            <p className={`${adminDashboard}__eyebrow`}>Workspace overview</p>
            <h1 className={`${adminDashboard}__title`}>Your learning hub, in focus.</h1>
            <p className={`${adminDashboard}__description`}>
              A quick look at what’s happening across your courses and community.
            </p>
          </div>
          <div className={`${adminDashboard}__date`}>
            <span className={`${adminDashboard}__date-dot`} aria-hidden="true" />
            <span>Last 30 days</span>
          </div>
        </header>

        <section className={`${adminDashboard}__stats`} aria-label="Workspace statistics">
          {stats.map((stat) => (
            <article
              className={`${adminDashboard}__stat ${adminDashboard}__stat--${stat.tone}`}
              key={stat.label}
            >
              <div className={`${adminDashboard}__stat-top`}>
                <span className={`${adminDashboard}__stat-label`}>{stat.label}</span>
                <span className={`${adminDashboard}__stat-mark`} aria-hidden="true" />
              </div>
              <strong className={`${adminDashboard}__stat-value`}>{stat.value}</strong>
              <span className={`${adminDashboard}__stat-change`}>{stat.change}</span>
            </article>
          ))}
        </section>

        <div className={`${adminDashboard}__content`}>
          <section className={`${adminDashboard}__panel ${adminDashboard}__chart-panel`}>
            <div className={`${adminDashboard}__panel-heading`}>
              <div>
                <p className={`${adminDashboard}__panel-kicker`}>Engagement</p>
                <h2 className={`${adminDashboard}__panel-title`}>Learner activity</h2>
              </div>
              <span className={`${adminDashboard}__panel-note`}>This week</span>
            </div>
            <div
              className={`${adminDashboard}__chart`}
              role="img"
              aria-label="Learner activity chart, highest on Friday"
            >
              <div className={`${adminDashboard}__chart-guides`} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className={`${adminDashboard}__bars`} aria-hidden="true">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div className={`${adminDashboard}__bar-column`} key={day}>
                    <span className={`${adminDashboard}__bar`} />
                    <span className={`${adminDashboard}__day`}>{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={`${adminDashboard}__panel ${adminDashboard}__activity-panel`}>
            <div className={`${adminDashboard}__panel-heading`}>
              <div>
                <p className={`${adminDashboard}__panel-kicker`}>What’s new</p>
                <h2 className={`${adminDashboard}__panel-title`}>Recent activity</h2>
              </div>
              <span className={`${adminDashboard}__activity-count`}>03</span>
            </div>
            <ul className={`${adminDashboard}__activity-list`}>
              {activity.map((item) => (
                <li className={`${adminDashboard}__activity-item`} key={item.name}>
                  <span
                    className={`${adminDashboard}__avatar ${adminDashboard}__avatar--${item.tone}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div className={`${adminDashboard}__activity-copy`}>
                    <p>
                      <strong>{item.name}</strong> {item.action}
                    </p>
                    <span>{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </Section>
  );
}

export default AdminDashboard;