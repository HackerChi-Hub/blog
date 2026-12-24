import WorkWithMePage from '../../components/WorkWithMePage';
import { buildCommunityProps } from '../../lib/community-data';
export default WorkWithMePage;
export async function getStaticProps() { return buildCommunityProps('en'); }
