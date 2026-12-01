import { signUpload } from '../_lib/cloudinary';
import { withAdmin } from '../_lib/http';

export default withAdmin(['POST'], async () => signUpload());
